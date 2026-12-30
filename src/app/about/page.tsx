import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "LevelLine Pros is an independent foundation-repair contractor directory. Compare local specialists, regional soil notes, and typical cost ranges.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm uppercase tracking-[0.2em] text-copper">About the directory</p>
      <h1 className="mt-3 font-serif text-4xl text-slate">LevelLine Pros</h1>
      <p className="mt-4 leading-7 text-ink">
        LevelLine Pros is an independent foundation-repair contractor directory. Homeowners use it to
        compare local specialists for piering, slab leveling, crawlspace encapsulation, and basement
        waterproofing, then request a free inspection from a chosen listing.
      </p>
      <p className="mt-4 leading-7 text-ink">
        The directory is not a lead broker. Inspection requests go to the selected contractor record
        only. Regional guides summarize soil, water-table, and typical cost ranges so visitors can
        compare markets before they contact a company.
      </p>
      <h2 className="mt-10 font-serif text-2xl text-slate">What you can do here</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
        <li>
          Browse the{" "}
          <Link href="/directory" className="text-copper hover:text-copper-dark">
            contractor directory
          </Link>{" "}
          by location, service, warranty, and verification.
        </li>
        <li>
          Read{" "}
          <Link href="/states/tx" className="text-copper hover:text-copper-dark">
            state and city cost guides
          </Link>{" "}
          for high-clay, basement, and crawlspace markets.
        </li>
        <li>
          Contractors can{" "}
          <Link href="/for-contractors" className="text-copper hover:text-copper-dark">
            request a listing
          </Link>{" "}
          or upgrade placement without selling homeowner leads to third parties.
        </li>
      </ul>
      <p className="mt-8 text-sm text-muted">
        Sample profiles, when shown, are fictional examples used to demonstrate listing layout. They
        are labeled on the contractor page.
      </p>
    </div>
  );
}
