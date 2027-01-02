import Link from "next/link";
import { notFound } from "next/navigation";
import { ContractorCard } from "@/components/ContractorCard";
import { getContractorsByState } from "@/lib/contractors";
import { formatCostRange } from "@/lib/format";
import { ContextualLinks } from "@/components/ContextualLinks";
import { jsonLdScript } from "@/lib/jsonld";
import { getPageLinks } from "@/lib/ranking-content";
import { getStateGuide, STATE_GUIDES } from "@/lib/regions";
import { pageMetadata, stateMetadata } from "@/lib/seo-metadata";

export function generateStaticParams() {
  return STATE_GUIDES.map((state) => ({ state: state.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }) {
  const { state: slug } = await params;
  const guide = getStateGuide(slug);
  if (!guide) return pageMetadata("/states", { title: "State guide", description: "Foundation repair and waterproofing guides by state." });
  return stateMetadata(guide);
}

export default async function StatePage({ params }: { params: Promise<{ state: string }> }) {
  const { state: slug } = await params;
  const guide = getStateGuide(slug);
  if (!guide) notFound();
  const contractors = await getContractorsByState(guide.stateCode);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${guide.state} foundation repair contractors`,
    description: guide.summary,
    about: guide.soilNotes,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <p className="text-sm uppercase tracking-wide text-muted">{guide.region}</p>
      <h1 className="mt-2 font-serif text-4xl text-slate">{guide.state} foundation & waterproofing guide</h1>
      <p className="mt-3 max-w-3xl text-muted">{guide.summary}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-line bg-white p-5">
          <p className="text-sm text-muted">Typical project range</p>
          <p className="mt-1 font-serif text-2xl">{formatCostRange(guide.costMin, guide.costMax)}</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5 md:col-span-2">
          <p className="text-sm text-muted">Soil and foundation notes</p>
          <p className="mt-1">{guide.soilNotes}</p>
        </div>
      </div>

      <h2 className="mt-10 font-serif text-3xl text-slate">Cities</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {guide.cities.map((city) => (
          <Link
            key={city.slug}
            href={`/states/${guide.slug}/${city.slug}`}
            className="rounded-xl border border-line bg-white p-4 hover:border-copper"
          >
            <p className="font-medium">{city.city}</p>
            <p className="mt-1 text-sm text-muted">{formatCostRange(city.costMin, city.costMax)}</p>
          </Link>
        ))}
      </div>

      <ContextualLinks links={getPageLinks(`/states/${guide.slug}`)} />

      <h2 className="mt-10 font-serif text-3xl text-slate">Contractors in {guide.state}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {contractors.map((contractor) => (
          <ContractorCard key={contractor.slug} contractor={contractor} />
        ))}
      </div>
    </div>
  );
}
