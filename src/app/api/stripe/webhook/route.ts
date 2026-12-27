import {
  completeCheckout,
  downgradeCanceledSubscription,
  getStripe,
  rememberSubscriptionId,
} from "@/lib/billing";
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
    const paid = session.status === "complete" && session.payment_status === "paid";
    if (paid) {
      const checkoutId = session.metadata?.checkout_id;
      const subscriptionId =
        typeof session.subscription === "string" ? session.subscription : session.subscription?.id;
      if (checkoutId) {
        if (subscriptionId) await rememberSubscriptionId(checkoutId, subscriptionId);
        await completeCheckout(checkoutId);
      } else if (session.id) {
        const rows = await sql<{ id: string }>(
          "select id from checkout_sessions where stripe_session_id = $1",
          [session.id],
        );
        if (rows[0]) {
          if (subscriptionId) await rememberSubscriptionId(rows[0].id, subscriptionId);
          await completeCheckout(rows[0].id);
        }
      }
    }
  }

  if (event.type === "customer.subscription.deleted" || event.type === "customer.subscription.updated") {
    const subscription = event.data.object;
    const status = event.type === "customer.subscription.deleted" ? "deleted" : subscription.status;
    if (status === "deleted" || status === "canceled" || status === "unpaid" || status === "past_due") {
      await downgradeCanceledSubscription({
        subscriptionId: subscription.id,
        status,
        checkoutId: subscription.metadata?.checkout_id,
        contractorSlug: subscription.metadata?.contractor_slug,
      });
    }
  }

  return Response.json({ received: true });
}
