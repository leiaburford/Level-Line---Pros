import { getContractorBySlug } from "@/lib/contractors";
import { createCheckoutSession, TIERS, type TierId } from "@/lib/billing";

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, unknown>;
  const contractorSlug = String(body.contractorSlug ?? "").trim();
  const contactEmail = String(body.contactEmail ?? "").trim();
  const tier = String(body.tier ?? "").trim() as TierId;

  if (!contractorSlug || !contactEmail || !(tier in TIERS)) {
    return Response.json({ error: "Contractor slug, email, and a valid tier are required." }, { status: 400 });
  }
  const contractor = await getContractorBySlug(contractorSlug);
  if (!contractor) {
    return Response.json({ error: "No listing matches that slug." }, { status: 404 });
  }

  const origin = new URL(request.url).origin;
  const session = await createCheckoutSession({
    contractorSlug,
    contactEmail,
    tier,
    origin,
  });
  return Response.json(session);
}
