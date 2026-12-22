import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { getContractorBySlug } from "@/lib/contractors";
import { formatCostRange } from "@/lib/format";
import { jsonLdScript } from "@/lib/jsonld";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const contractor = await getContractorBySlug(slug);
  if (!contractor) return { title: "Contractor" };
  return {
    title: `${contractor.name} in ${contractor.city}, ${contractor.state_code}`,
    description: contractor.about,
  };
}

export default async function ContractorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const contractor = await getContractorBySlug(slug);
  if (!contractor) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: contractor.name,
    description: contractor.about,
    address: {
      "@type": "PostalAddress",
      addressLocality: contractor.city,
      addressRegion: contractor.state_code,
      postalCode: contractor.zip,
    },
    areaServed: `${contractor.city}, ${contractor.state}`,
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.2fr_0.8fr]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <article>
        <div className="flex flex-wrap gap-2 text-xs">
          {contractor.sample ? (
            <span className="rounded-full bg-sand px-2 py-1 text-muted">Sample listing — fictional company</span>
          ) : null}
          {contractor.exclusive_city_sponsor ? (
            <span className="rounded-full bg-copper px-2 py-1 text-white">Exclusive City Sponsor</span>
          ) : null}
          {contractor.featured ? (
            <span className="rounded-full bg-amber/20 px-2 py-1 text-copper-dark">Featured</span>
          ) : null}
          {contractor.verified ? (
            <span className="rounded-full bg-slate/10 px-2 py-1 text-slate">Verified</span>
          ) : null}
        </div>
        <h1 className="mt-3 font-serif text-4xl text-slate">{contractor.name}</h1>
        <p className="mt-2 text-muted">
          {contractor.city}, {contractor.state} {contractor.zip}
        </p>
        <p className="mt-5 leading-7">{contractor.about}</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-white p-4">
            <dt className="text-sm text-muted">Typical project cost</dt>
            <dd className="mt-1 font-medium">{formatCostRange(contractor.cost_min, contractor.cost_max)}</dd>
          </div>
          <div className="rounded-xl border border-line bg-white p-4">
            <dt className="text-sm text-muted">Warranty</dt>
            <dd className="mt-1 font-medium">{contractor.warranty_years}-year workmanship warranty</dd>
          </div>
          <div className="rounded-xl border border-line bg-white p-4">
            <dt className="text-sm text-muted">Credentials</dt>
            <dd className="mt-1 font-medium">
              {contractor.licensed ? "Licensed" : "License not listed"} ·{" "}
              {contractor.insured ? "Insured" : "Insurance not listed"}
            </dd>
          </div>
          <div className="rounded-xl border border-line bg-white p-4">
            <dt className="text-sm text-muted">Experience</dt>
            <dd className="mt-1 font-medium">
              {contractor.years_in_business} years · {contractor.review_count} sample reviews
            </dd>
          </div>
        </dl>
        <h2 className="mt-8 font-serif text-2xl text-slate">Services</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {contractor.specialties.map((service) => (
            <li key={service} className="rounded-md border border-line bg-white px-3 py-2 text-sm">
              {service}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Listed phone {contractor.phone}. Sample contact details use reserved example addresses.
        </p>
      </article>
      <LeadForm
        contractorSlug={contractor.slug}
        contractorName={contractor.name}
        defaultCity={contractor.city}
        defaultState={contractor.state_code}
        defaultZip={contractor.zip}
      />
    </div>
  );
}
