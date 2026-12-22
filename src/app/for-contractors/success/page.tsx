import Link from "next/link";
import { completeCheckout } from "@/lib/billing";
import { sql } from "@/lib/db";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string }>;
}) {
  const { session } = await searchParams;
  let message = "Checkout session missing.";
  let slug = "";

  if (session) {
    const result = await completeCheckout(session);
    message = result.message;
    const rows = await sql<{ contractor_slug: string }>(
      "select contractor_slug from checkout_sessions where id = $1",
      [session],
    );
    slug = rows[0]?.contractor_slug ?? "";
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
