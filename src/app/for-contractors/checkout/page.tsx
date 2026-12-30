import { sql } from "@/lib/db";
import { TIERS, type TierId } from "@/lib/billing";
import { SandboxPayButton } from "@/components/SandboxPayButton";

export const metadata = {
  title: "Listing checkout",
  description: "Complete a LevelLine Pros featured or sponsor listing upgrade request.",
  alternates: { canonical: "/for-contractors/checkout" },
  robots: { index: false, follow: false },
};

export default async function SandboxCheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string }>;
}) {
  const { session } = await searchParams;
  if (!session) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <h1 className="font-serif text-3xl">Checkout session missing</h1>
      </div>
    );
  }

  const rows = await sql<{
    id: string;
    contractor_slug: string;
    contact_email: string;
    tier: TierId;
    status: string;
  }>("select id, contractor_slug, contact_email, tier, status from checkout_sessions where id = $1", [session]);
  const checkout = rows[0];
  if (!checkout) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <h1 className="font-serif text-3xl">Checkout session not found</h1>
      </div>
    );
  }

  const tier = TIERS[checkout.tier];

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <p className="text-sm uppercase tracking-wide text-copper">Preview checkout</p>
      <h1 className="mt-2 font-serif text-4xl text-slate">Confirm sponsorship</h1>
      <p className="mt-3 text-muted">
        Stripe keys are not configured, so this preview checkout saves the upgrade request without charging
        a card and without changing the listing tier. Live billing turns on automatically when
        STRIPE_SECRET_KEY is set.
      </p>
      <div className="mt-6 rounded-xl border border-line bg-white p-5">
        <p className="font-medium">{tier.name}</p>
        <p className="mt-1 font-serif text-3xl">{tier.label}</p>
        <p className="mt-3 text-sm text-muted">Listing: {checkout.contractor_slug}</p>
        <p className="text-sm text-muted">Receipt email: {checkout.contact_email}</p>
        <p className="text-sm text-muted">Status: {checkout.status}</p>
        <div className="mt-5">
          <SandboxPayButton sessionId={checkout.id} />
        </div>
      </div>
    </div>
  );
}
