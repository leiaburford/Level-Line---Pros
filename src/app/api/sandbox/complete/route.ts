import { completeCheckout, stripeConfigured } from "@/lib/billing";

export async function POST(request: Request) {
  if (stripeConfigured()) {
    return Response.json({ error: "Preview checkout is disabled while Stripe is configured." }, { status: 400 });
  }
  const body = (await request.json()) as { sessionId?: string };
  const sessionId = String(body.sessionId ?? "").trim();
  if (!sessionId) {
    return Response.json({ error: "Missing session." }, { status: 400 });
  }
  const result = await completeCheckout(sessionId);
  if (!result.ok) {
    return Response.json({ error: result.message }, { status: 404 });
  }
  return Response.json(result);
}
