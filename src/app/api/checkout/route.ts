import { getContractorBySlug } from "@/lib/contractors";
import { createCheckoutSession, TIERS, type TierId } from "@/lib/billing";
import {
  clip,
  isEmail,
  PUBLIC_BODY_LIMITS,
  parseJsonObject,
  publicWriteBlocked,
  readCappedText,
  recentCount,
  recordPublicWrite,
} from "@/lib/public-write";

export async function POST(request: Request) {
  const raw = await readCappedText(request, PUBLIC_BODY_LIMITS.checkout);
  if (!raw.ok) return raw.response;
  const body = parseJsonObject(raw.text);
  if (!body) {
    return Response.json({ error: "Send a JSON checkout request." }, { status: 400 });
  }

  const contractorSlug = clip(body.contractorSlug, 80);
  const contactEmail = clip(body.contactEmail, 254).toLowerCase();
  const tier = clip(body.tier, 40) as TierId;

  if (!contractorSlug || !contactEmail || !(tier in TIERS)) {
    return Response.json({ error: "Contractor slug, email, and a valid tier are required." }, { status: 400 });
  }
  if (!isEmail(contactEmail)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (await publicWriteBlocked("checkout", 30, "interval '1 hour'")) {
    return Response.json({ error: "Checkout is paused. Try again later." }, { status: 429 });
  }
  if (
    (await recentCount(
      `select count(*)::text as count from checkout_sessions
       where lower(contact_email) = lower($1) and created_at > now() - interval '1 hour'`,
      [contactEmail],
    )) >= 5
  ) {
    return Response.json({ error: "Too many checkout requests from this email. Try again later." }, { status: 429 });
  }

  const contractor = await getContractorBySlug(contractorSlug);
  if (!contractor) {
    return Response.json({ error: "No listing matches that slug." }, { status: 404 });
  }

  await recordPublicWrite("checkout");
  const origin = new URL(request.url).origin;
  const session = await createCheckoutSession({
    contractorSlug,
    contactEmail,
    tier,
    origin,
  });
  return Response.json(session);
}
