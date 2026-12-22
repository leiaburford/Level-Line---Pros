import { randomUUID } from "node:crypto";
import Stripe from "stripe";
import { sql } from "./db";

export const TIERS = {
  featured: { id: "featured", name: "Featured Contractor", amount: 14900, label: "$149/mo" },
  exclusive: { id: "exclusive", name: "Exclusive City Sponsor", amount: 34900, label: "$349/mo" },
} as const;

export type TierId = keyof typeof TIERS;

export function stripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim());
}

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return null;
  return new Stripe(key);
}

export async function createCheckoutSession(input: {
  contractorSlug: string;
  contactEmail: string;
  tier: TierId;
  origin: string;
}): Promise<{ id: string; mode: "stripe" | "sandbox"; url: string }> {
  const id = randomUUID();
  await sql(
    `insert into checkout_sessions (id, contractor_slug, contact_email, tier, status)
     values ($1, $2, $3, $4, 'pending')`,
    [id, input.contractorSlug, input.contactEmail, input.tier],
  );

  const stripe = getStripe();
  if (!stripe) {
    return { id, mode: "sandbox", url: `/for-contractors/checkout?session=${id}` };
  }

  const origin = input.origin.replace(/\/$/, "");
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: input.contactEmail,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: TIERS[input.tier].amount,
          recurring: { interval: "month" },
          product_data: { name: `LevelLine Pros ${TIERS[input.tier].name}` },
        },
      },
    ],
    success_url: `${origin}/for-contractors/success?session=${id}&stripe={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/for-contractors`,
    metadata: { checkout_id: id, contractor_slug: input.contractorSlug, tier: input.tier },
  });

  if (!session.url) {
    throw new Error("Stripe did not return a checkout URL");
  }

  await sql("update checkout_sessions set stripe_session_id = $2 where id = $1", [id, session.id]);
  return { id, mode: "stripe", url: session.url };
}

type CheckoutRow = {
  id: string;
  contractor_slug: string;
  tier: string;
  status: string;
  stripe_session_id: string | null;
};

async function getCheckout(sessionId: string): Promise<CheckoutRow | null> {
  const rows = await sql<CheckoutRow>(
    "select id, contractor_slug, tier, status, stripe_session_id from checkout_sessions where id = $1",
    [sessionId],
  );
  return rows[0] ?? null;
}

export async function readCheckoutStatus(sessionId: string): Promise<{
  found: boolean;
  complete: boolean;
  slug: string;
  message: string;
}> {
  const session = await getCheckout(sessionId);
  if (!session) {
    return { found: false, complete: false, slug: "", message: "Checkout session not found." };
  }
  if (session.status === "complete") {
    return {
      found: true,
      complete: true,
      slug: session.contractor_slug,
      message: "Sponsorship is active on the listing.",
    };
  }
  if (session.status === "requested") {
    return {
      found: true,
      complete: false,
      slug: session.contractor_slug,
      message: "Upgrade request saved. Featured and sponsor placement are applied after billing is confirmed.",
    };
  }
  return {
    found: true,
    complete: false,
    slug: session.contractor_slug,
    message: "Payment is not complete yet.",
  };
}

export async function completeSandboxCheckout(sessionId: string): Promise<{ ok: boolean; message: string }> {
  if (stripeConfigured()) {
    return { ok: false, message: "Preview checkout is disabled while Stripe is configured." };
  }
  const session = await getCheckout(sessionId);
  if (!session) return { ok: false, message: "Checkout session not found." };
  if (session.stripe_session_id) {
    return { ok: false, message: "This checkout requires a verified payment." };
  }
  if (session.status === "requested" || session.status === "complete") {
    return {
      ok: true,
      message: "Upgrade request saved. Featured and sponsor placement are applied after billing is confirmed.",
    };
  }
  await sql(
    "update checkout_sessions set status = 'requested', completed_at = now() where id = $1 and status = 'pending'",
    [sessionId],
  );
  return {
    ok: true,
    message: "Upgrade request saved. Featured and sponsor placement are applied after billing is confirmed.",
  };
}

export async function listUpgradeRequests(): Promise<
  { id: string; contractor_slug: string; contact_email: string; tier: string; status: string; created_at: string }[]
> {
  return sql(
    `select id, contractor_slug, contact_email, tier, status, created_at
     from checkout_sessions
     where status in ('requested', 'pending')
     order by created_at desc
     limit 100`,
  );
}

export async function completePaidStripeCheckout(
  sessionId: string,
  stripeSessionId: string,
): Promise<{ ok: boolean; message: string }> {
  const stripe = getStripe();
  if (!stripe) return { ok: false, message: "Stripe is not configured." };
  const session = await getCheckout(sessionId);
  if (!session) return { ok: false, message: "Checkout session not found." };
  if (!session.stripe_session_id || session.stripe_session_id !== stripeSessionId) {
    return { ok: false, message: "Checkout session does not match this payment." };
  }

  const stripeSession = await stripe.checkout.sessions.retrieve(stripeSessionId);
  const paid =
    stripeSession.status === "complete" &&
    (stripeSession.payment_status === "paid" || stripeSession.payment_status === "no_payment_required");
  if (!paid || stripeSession.metadata?.checkout_id !== sessionId) {
    return { ok: false, message: "Payment is not complete yet." };
  }
  return completeCheckout(sessionId);
}

export async function completeCheckout(sessionId: string): Promise<{ ok: boolean; message: string }> {
  const session = await getCheckout(sessionId);
  if (!session) return { ok: false, message: "Checkout session not found." };
  if (session.status === "complete") return { ok: true, message: "Sponsorship is active on the listing." };
  if (!session.stripe_session_id) {
    return { ok: false, message: "This checkout requires a verified payment." };
  }

  if (session.tier === "exclusive") {
    await sql(
      `update contractors
       set exclusive_city_sponsor = true, featured = true, verified = true, updated_at = now()
       where slug = $1`,
      [session.contractor_slug],
    );
  } else {
    await sql(
      `update contractors
       set featured = true, verified = true, updated_at = now()
       where slug = $1`,
      [session.contractor_slug],
    );
  }

  await sql(
    "update checkout_sessions set status = 'complete', completed_at = now() where id = $1",
    [sessionId],
  );
  return { ok: true, message: "Sponsorship is active on the listing." };
}
