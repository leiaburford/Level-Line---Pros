import { getContractorBySlug, insertLead, recentLeadCount } from "@/lib/contractors";
import { PROBLEM_TYPES } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const problemType = String(body.problemType ?? "").trim();
  const contractorSlug = String(body.contractorSlug ?? "").trim();

  if (!name || !email || !phone || !problemType || !contractorSlug) {
    return Response.json({ error: "Name, email, phone, problem type, and contractor are required." }, { status: 400 });
  }
  if (!PROBLEM_TYPES.includes(problemType as (typeof PROBLEM_TYPES)[number])) {
    return Response.json({ error: "Unknown problem type." }, { status: 400 });
  }
  if ((await recentLeadCount(email)) >= 5) {
    return Response.json({ error: "Too many requests from this email. Try again later." }, { status: 429 });
  }

  const contractor = await getContractorBySlug(contractorSlug);
  if (!contractor) {
    return Response.json({ error: "Contractor not found." }, { status: 404 });
  }

  const lead = await insertLead({
    contractorId: contractor.id,
    contractorSlug: contractor.slug,
    contractorName: contractor.name,
    name,
    email,
    phone,
    address: String(body.address ?? "").trim() || undefined,
    city: String(body.city ?? "").trim() || undefined,
    state: String(body.state ?? "").trim() || undefined,
    zip: String(body.zip ?? "").trim() || undefined,
    problemType,
    details: String(body.details ?? "").trim() || undefined,
  });

  return Response.json({ ok: true, id: lead.id });
}
