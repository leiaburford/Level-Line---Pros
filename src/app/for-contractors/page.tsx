import { CheckoutForm } from "@/components/CheckoutForm";
import { stripeConfigured } from "@/lib/billing";

export const metadata = {
  title: "For contractors",
  description: "List your foundation repair company and upgrade to Featured or Exclusive City Sponsor.",
  alternates: { canonical: "/for-contractors" },
};

export default async function ForContractorsPage({
  searchParams,
}: {
  searchParams: Promise<{ applied?: string }>;
}) {
  const liveBilling = stripeConfigured();
  const { applied } = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-serif text-4xl text-slate">List your company</h1>
      <p className="mt-3 max-w-2xl text-muted">
        LevelLine Pros is a hands-off directory. Homeowners request inspections on your profile. Featured
        and Exclusive City Sponsor tiers raise placement without selling leads to brokers.
      </p>
      <p className="mt-2 text-sm text-muted">
        Billing mode: {liveBilling ? "Stripe Checkout is configured." : "Preview checkout saves upgrade requests until Stripe keys are added. Listing tiers stay unchanged until payment is confirmed."}
      </p>
      {applied ? (
        <p className="mt-3 rounded-md bg-white p-3 text-sm">Listing request received. The directory team will review it.</p>
      ) : null}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-line bg-white p-6 shadow-sm">
          <p className="text-sm uppercase tracking-wide text-muted">Featured Contractor</p>
          <p className="mt-2 font-serif text-4xl text-slate">$149/mo</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Featured badge and directory priority</li>
            <li>Verified placement after review</li>
            <li>Inspection requests stay on your listing</li>
          </ul>
        </article>
        <article className="rounded-xl border border-copper bg-white p-6 shadow-sm">
          <p className="text-sm uppercase tracking-wide text-copper">Exclusive City Sponsor</p>
          <p className="mt-2 font-serif text-4xl text-slate">$349/mo</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Top placement in the sponsored city</li>
            <li>Exclusive sponsor badge</li>
            <li>Includes Featured and Verified flags</li>
          </ul>
        </article>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <CheckoutForm />
        <ApplicationForm />
      </div>
    </div>
  );
}

function ApplicationForm() {
  return (
    <form action="/api/applications" method="post" className="rounded-xl border border-line bg-white p-5 shadow-sm">
      <h2 className="font-serif text-2xl text-slate">Request a new listing</h2>
      <p className="mt-1 text-sm text-muted">Not in the directory yet? Send company details for review.</p>
      <div className="mt-4 grid gap-3">
        <input name="companyName" required placeholder="Company name" className="rounded-md border border-line px-3 py-2" />
        <input name="contactName" required placeholder="Contact name" className="rounded-md border border-line px-3 py-2" />
        <input name="email" type="email" required placeholder="Email" className="rounded-md border border-line px-3 py-2" />
        <input name="phone" required placeholder="Phone" className="rounded-md border border-line px-3 py-2" />
        <div className="grid grid-cols-2 gap-2">
          <input name="city" required placeholder="City" className="rounded-md border border-line px-3 py-2" />
          <input name="state" required placeholder="State" className="rounded-md border border-line px-3 py-2" />
        </div>
        <input name="specialties" placeholder="Specialties" className="rounded-md border border-line px-3 py-2" />
        <textarea name="notes" rows={3} placeholder="Notes" className="rounded-md border border-line px-3 py-2" />
        <button className="rounded-md bg-slate px-4 py-2 font-medium text-white">Submit listing request</button>
      </div>
    </form>
  );
}
