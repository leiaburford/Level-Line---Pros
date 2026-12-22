import { completeCheckout, getStripe } from "@/lib/billing";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!stripe || !secret) {
    return Response.json({ error: "Stripe webhook is not configured." }, { status: 400 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return Response.json({ error: "Missing signature." }, { status: 400 });
  }

  const payload = await request.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch {
    return Response.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const paid =
      session.status === "complete" &&
      (session.payment_status === "paid" || session.payment_status === "no_payment_required");
    if (paid) {
      const checkoutId = session.metadata?.checkout_id;
      if (checkoutId) {
        await completeCheckout(checkoutId);
      } else if (session.id) {
        const rows = await sql<{ id: string }>(
          "select id from checkout_sessions where stripe_session_id = $1",
          [session.id],
        );
        if (rows[0]) await completeCheckout(rows[0].id);
      }
    }
  }

  return Response.json({ received: true });
}
