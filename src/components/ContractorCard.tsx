import Link from "next/link";
import { formatCostRange } from "@/lib/format";
import type { Contractor } from "@/lib/types";

export function ContractorCard({ contractor }: { contractor: Contractor }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-white p-5 shadow-sm">
      <div className="flex flex-wrap gap-2 text-xs">
        {contractor.sample ? (
          <span className="rounded-full bg-sand px-2 py-1 text-muted">Sample listing</span>
        ) : null}
        {contractor.exclusive_city_sponsor ? (
          <span className="rounded-full bg-copper px-2 py-1 text-white">Exclusive City Sponsor</span>
        ) : null}
        {contractor.featured && !contractor.exclusive_city_sponsor ? (
          <span className="rounded-full bg-amber/20 px-2 py-1 text-copper-dark">Featured</span>
        ) : null}
        {contractor.verified ? (
          <span className="rounded-full bg-slate/10 px-2 py-1 text-slate">Verified</span>
        ) : null}
      </div>
      <h3 className="mt-3 font-serif text-xl text-slate">
        <Link href={`/contractors/${contractor.slug}`}>{contractor.name}</Link>
      </h3>
      <p className="mt-1 text-sm text-muted">
        {contractor.city}, {contractor.state_code}
        {contractor.zip ? ` ${contractor.zip}` : ""}
      </p>
      <p className="mt-3 text-sm">{contractor.specialties.join(" · ")}</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-muted">Typical project</dt>
          <dd className="font-medium">{formatCostRange(contractor.cost_min, contractor.cost_max)}</dd>
        </div>
        {contractor.warranty_years != null ? (
          <div>
            <dt className="text-muted">Warranty</dt>
            <dd className="font-medium">{contractor.warranty_years} years</dd>
          </div>
        ) : null}
      </dl>
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
        {contractor.licensed === true ? <span>Licensed</span> : null}
        {contractor.insured === true ? <span>Insured</span> : null}
        {contractor.rating ? <span>{contractor.rating.toFixed(1)} rating</span> : null}
      </div>
      <Link
        href={`/contractors/${contractor.slug}`}
        className="mt-5 inline-flex justify-center rounded-md bg-slate px-4 py-2 text-sm font-medium !text-white hover:bg-slate-deep"
      >
        View profile
      </Link>
    </article>
  );
}
