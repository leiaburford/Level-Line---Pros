import { getContractorBySlug, insertLead, recentLeadCount } from "@/lib/contractors";
import { notifyLead } from "@/lib/notify";
import {
  clip,
  isEmail,
  PUBLIC_BODY_LIMITS,
  parseJsonObject,
  publicWriteBlocked,
  readCappedText,
  recordPublicWrite,
} from "@/lib/public-write";
import { PROBLEM_TYPES } from "@/lib/types";

export async function POST(request: Request) {
  const raw = await readCappedText(request, PUBLIC_BODY_LIMITS.leads);
  if (!raw.ok) return raw.response;
  const body = parseJsonObject(raw.text);
  if (!body) {
    return Response.json({ error: "Send a JSON inspection request." }, { status: 400 });
  }

  const name = clip(body.name, 120);
  const email = clip(body.email, 254).toLowerCase();
  const phone = clip(body.phone, 40);
  const problemType = clip(body.problemType, 80);
  const contractorSlug = clip(body.contractorSlug, 80);
  const address = clip(body.address, 200);
  const city = clip(body.city, 80);
  const state = clip(body.state, 40);
  const zip = clip(body.zip, 16);
  const details = clip(body.details, 2000);

  if (!name || !email || !phone || !problemType || !contractorSlug) {
    return Response.json({ error: "Name, email, phone, problem type, and contractor are required." }, { status: 400 });
  }
  if (!isEmail(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!PROBLEM_TYPES.includes(problemType as (typeof PROBLEM_TYPES)[number])) {
    return Response.json({ error: "Unknown problem type." }, { status: 400 });
  }
  if (await publicWriteBlocked("leads", 40, "interval '1 hour'")) {
    return Response.json({ error: "Inspection requests are paused. Try again later." }, { status: 429 });
  }
  if ((await recentLeadCount(email)) >= 5) {
    return Response.json({ error: "Too many requests from this email. Try again later." }, { status: 429 });
  }

  const contractor = await getContractorBySlug(contractorSlug);
  if (!contractor) {
    return Response.json({ error: "Contractor not found." }, { status: 404 });
  }

  await recordPublicWrite("leads");
  const lead = await insertLead({
    contractorId: contractor.id,
    contractorSlug: contractor.slug,
    contractorName: contractor.name,
    name,
    email,
    phone,
    address: address || undefined,
    city: city || undefined,
    state: state || undefined,
    zip: zip || undefined,
    problemType,
    details: details || undefined,
  });

  await notifyLead({
    kind: "inspection",
    payload: {
      id: lead.id,
      contractorSlug: contractor.slug,
      contractorName: contractor.name,
      name,
      email,
      phone,
      address: address || null,
      city: city || null,
      state: state || null,
      zip: zip || null,
      problemType,
      details: details || null,
    },
  });

  return Response.json({ ok: true, id: lead.id });
}
