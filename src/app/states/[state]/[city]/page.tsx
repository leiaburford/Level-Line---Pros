import { notFound } from "next/navigation";
import { ContractorCard } from "@/components/ContractorCard";
import { getContractorsByCity } from "@/lib/contractors";
import { formatCostRange } from "@/lib/format";
import { jsonLdScript } from "@/lib/jsonld";
import { getCityGuide, getStateGuide, STATE_GUIDES } from "@/lib/regions";
import { cityMetadata, pageMetadata } from "@/lib/seo-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state: stateSlug, city: citySlug } = await params;
  const city = getCityGuide(stateSlug, citySlug);
  if (!city) {
    return pageMetadata(`/states/${stateSlug}`, {
      title: "City guide",
      description: "Foundation repair and waterproofing guides by city.",
    });
  }
  return cityMetadata(stateSlug, city);
}

export function generateStaticParams() {
  return STATE_GUIDES.flatMap((state) =>
    state.cities.map((city) => ({ state: state.slug, city: city.slug })),
  );
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getStateGuide(stateSlug);
  const city = getCityGuide(stateSlug, citySlug);
  if (!state || !city) notFound();
  const contractors = await getContractorsByCity(state.stateCode, city.city);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${city.city}, ${city.stateCode} foundation repair contractors`,
    description: city.riskNotes,
    about: city.soilNotes,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <p className="text-sm text-muted">
        {state.state} · {city.zips.join(", ")}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-slate">
        {city.city} foundation repair and waterproofing
      </h1>
      <p className="mt-3 max-w-3xl text-muted">{city.riskNotes}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-line bg-white p-5">
          <p className="text-sm text-muted">Average repair range</p>
          <p className="mt-1 font-serif text-2xl">{formatCostRange(city.costMin, city.costMax)}</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5 md:col-span-2">
          <p className="text-sm text-muted">Local soil notes</p>
          <p className="mt-1">{city.soilNotes}</p>
          <p className="mt-3 text-sm text-muted">Typical issues: {city.typicalIssues.join(", ")}</p>
        </div>
      </div>
      <h2 className="mt-10 font-serif text-3xl text-slate">Local contractors</h2>
      <p className="mt-2 text-sm text-muted">Listings in this city come from the LevelLine Pros directory.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {contractors.map((contractor) => (
          <ContractorCard key={contractor.slug} contractor={contractor} />
        ))}
      </div>
    </div>
  );
}
