import Link from "next/link";
import { completePaidStripeCheckout, readCheckoutStatus, stripeConfigured } from "@/lib/billing";

export const metadata = {
  title: "Listing upgrade confirmation",
  description: "Confirmation page for a LevelLine Pros contractor listing upgrade.",
  alternates: { canonical: "/for-contractors/success" },
  robots: { index: false, follow: false },
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string; stripe?: string }>;
}) {
  const { session, stripe } = await searchParams;
  let message = "Checkout session missing.";
  let slug = "";

  if (session) {
    if (stripeConfigured() && stripe) {
      const paid = await completePaidStripeCheckout(session, stripe);
      message = paid.message;
    }
    const status = await readCheckoutStatus(session);
    slug = status.slug;
    if (status.complete) {
      message = status.message;
    } else if (!stripeConfigured()) {
      message = status.message;
    } else if (!stripe) {
      message = "Payment is not complete yet.";
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-serif text-4xl text-slate">Sponsorship update</h1>
      <p className="mt-3 text-muted">{message}</p>
      <div className="mt-6 flex gap-3">
        {slug ? (
          <Link href={`/contractors/${slug}`} className="rounded-md bg-copper px-4 py-2 !text-white">
            View listing
          </Link>
        ) : null}
        <Link href="/for-contractors" className="rounded-md border border-line bg-white px-4 py-2">
          Back to pricing
        </Link>
      </div>
    </div>
  );
}
