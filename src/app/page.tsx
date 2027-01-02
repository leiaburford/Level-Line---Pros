import Link from "next/link";
import { ContractorCard } from "@/components/ContractorCard";
import { SearchForm } from "@/components/SearchForm";
import { getFeaturedContractors, listContractors } from "@/lib/contractors";
import { formatCostRange } from "@/lib/format";
import { ContextualLinks } from "@/components/ContextualLinks";
import { homepageJsonLd, jsonLdScript } from "@/lib/jsonld";
import { getPageLinks } from "@/lib/ranking-content";
import { STATE_GUIDES } from "@/lib/regions";
import { getSiteUrl } from "@/lib/site";
import { PROBLEM_TYPES } from "@/lib/types";

export const metadata = {
  title: { absolute: "Foundation Repair Directory | LevelLine Pros" },
  description:
    "Compare local foundation repair and waterproofing contractors, regional cost ranges, and request a free inspection.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const featured = await getFeaturedContractors(6);
  const listed = featured.length > 0 ? featured : (await listContractors()).slice(0, 6);
  const costStrip = STATE_GUIDES.slice(0, 6);
  const siteUrl = (await getSiteUrl()) || "https://levellinepros.com";

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(homepageJsonLd(siteUrl)) }}
      />
      <section className="bg-slate-deep text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-amber">Independent contractor directory</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              Compare foundation repair and waterproofing contractors without broker spam.
            </h1>
            <p className="mt-4 max-w-xl text-white/75">
              LevelLine Pros helps homeowners review local specialists, regional soil and water-table risks,
              and typical cost ranges — then request a free inspection directly.
            </p>
            <div className="mt-6">
              <SearchForm />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <p className="font-serif text-2xl">What homeowners compare</p>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>Slab piering, helical and push piers</li>
              <li>Mudjacking and polyurethane leveling</li>
              <li>Basement waterproofing and French drains</li>
              <li>Crawlspace encapsulation</li>
              <li>Warranty length, license, and insurance badges</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-serif text-3xl text-slate">Start with the problem you see</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PROBLEM_TYPES.map((problem) => (
            <Link
              key={problem}
              href={`/directory?problem=${encodeURIComponent(problem)}`}
              className="rounded-xl border border-line bg-white px-4 py-5 text-center font-medium shadow-sm hover:border-copper"
            >
              {problem}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-3xl text-slate">
              {featured.length > 0 ? "Featured contractors" : "Listed contractors"}
            </h2>
            <Link href={featured.length > 0 ? "/directory?featured=1" : "/directory"} className="text-sm text-copper">
              {featured.length > 0 ? "View all featured" : "View the directory"}
            </Link>
          </div>
          <p className="mt-2 text-sm text-muted">
            Compare local foundation repair and waterproofing companies, then request an inspection on the
            contractor profile.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {listed.map((contractor) => (
              <ContractorCard key={contractor.slug} contractor={contractor} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-serif text-3xl text-slate">Regional repair cost guide</h2>
        <p className="mt-2 text-sm text-muted">
          Typical project ranges for piering, leveling, and waterproofing in high-clay and high-water-table
          markets. Figures are planning ranges, not quotes.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {costStrip.map((state) => (
            <Link
              key={state.slug}
              href={`/states/${state.slug}`}
              className="rounded-xl border border-line bg-white p-5 shadow-sm hover:border-copper"
            >
              <p className="text-xs uppercase tracking-wide text-muted">{state.region}</p>
              <h3 className="mt-1 font-serif text-2xl text-slate">{state.state}</h3>
              <p className="mt-2 text-sm text-muted">{state.soilNotes}</p>
              <p className="mt-3 font-medium">{formatCostRange(state.costMin, state.costMax)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <ContextualLinks links={getPageLinks("/")} />
      </section>
    </div>
  );
}
