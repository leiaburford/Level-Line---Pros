import { ContextualLinks } from "@/components/ContextualLinks";
import { ContractorCard } from "@/components/ContractorCard";
import { SearchForm } from "@/components/SearchForm";
import { listContractors } from "@/lib/contractors";
import { getPageLinks } from "@/lib/ranking-content";
import { STATE_GUIDES } from "@/lib/regions";
import { DIRECTORY_METADATA, pageMetadata } from "@/lib/seo-metadata";
import { SPECIALTIES } from "@/lib/types";

export const metadata = pageMetadata("/directory", DIRECTORY_METADATA);

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function DirectoryPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const filters = {
    q: first(params.q),
    state: first(params.state),
    city: first(params.city),
    service: first(params.service),
    warranty: first(params.warranty),
    verified: first(params.verified),
    featured: first(params.featured),
    problem: first(params.problem),
  };
  const contractors = await listContractors(filters);
  const cities = STATE_GUIDES.flatMap((state) =>
    state.cities.map((city) => ({ city: city.city, state: state.stateCode })),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-serif text-4xl text-slate">Contractor directory</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Filter listings by state, city, service, warranty, and verification status. Blank prices show as
        contact for quote.
      </p>
      <ContextualLinks links={getPageLinks("/directory")} />
      <div className="mt-6">
        <SearchForm defaultQuery={filters.q} defaultProblem={filters.problem} />
      </div>

      <form className="mt-6 grid gap-3 rounded-xl border border-line bg-white p-4 md:grid-cols-3 lg:grid-cols-6">
        <input type="hidden" name="q" value={filters.q} />
        <input type="hidden" name="problem" value={filters.problem} />
        <select name="state" defaultValue={filters.state} className="rounded-md border border-line px-3 py-2 text-sm">
          <option value="">All states</option>
          {STATE_GUIDES.map((state) => (
            <option key={state.stateCode} value={state.stateCode}>
              {state.state}
            </option>
          ))}
        </select>
        <select name="city" defaultValue={filters.city} className="rounded-md border border-line px-3 py-2 text-sm">
          <option value="">All cities</option>
          {cities.map((city) => (
            <option key={`${city.state}-${city.city}`} value={city.city}>
              {city.city}, {city.state}
            </option>
          ))}
        </select>
        <select name="service" defaultValue={filters.service} className="rounded-md border border-line px-3 py-2 text-sm">
          <option value="">All services</option>
          {SPECIALTIES.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        <select name="warranty" defaultValue={filters.warranty} className="rounded-md border border-line px-3 py-2 text-sm">
          <option value="">Any warranty</option>
          <option value="10">10+ years</option>
          <option value="15">15+ years</option>
          <option value="20">20+ years</option>
        </select>
        <select name="verified" defaultValue={filters.verified} className="rounded-md border border-line px-3 py-2 text-sm">
          <option value="">Any verification</option>
          <option value="1">Verified only</option>
        </select>
        <select name="featured" defaultValue={filters.featured} className="rounded-md border border-line px-3 py-2 text-sm">
          <option value="">All tiers</option>
          <option value="1">Featured / sponsors</option>
        </select>
        <button className="rounded-md bg-slate px-4 py-2 text-sm font-medium text-white md:col-span-3 lg:col-span-6">
          Apply filters
        </button>
      </form>

      {filters.problem ? (
        <p className="mt-4 text-sm text-muted">
          Showing contractors tagged for {filters.problem}.
        </p>
      ) : null}

      <p className="mt-6 text-sm text-muted">{contractors.length} contractors match these filters.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {contractors.map((contractor) => (
          <ContractorCard key={contractor.slug} contractor={contractor} />
        ))}
      </div>
    </div>
  );
}
