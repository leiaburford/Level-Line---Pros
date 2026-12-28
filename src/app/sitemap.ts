import { listContractors } from "@/lib/contractors";
import { STATE_GUIDES } from "@/lib/regions";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const contractors = await listContractors();
  const base = await getSiteUrl();
  return [
    { url: `${base}/`, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${base}/directory`, changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${base}/for-contractors`, changeFrequency: "monthly" as const, priority: 0.6 },
    ...STATE_GUIDES.map((state) => ({
      url: `${base}/states/${state.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...STATE_GUIDES.flatMap((state) =>
      state.cities.map((city) => ({
        url: `${base}/states/${state.slug}/${city.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ),
    ...contractors.map((contractor) => ({
      url: `${base}/contractors/${contractor.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
