import { STATE_GUIDES } from "@/lib/regions";

export const SITE_NAME = "LevelLine Pros";
export const SITE_DESCRIPTION =
  "Independent foundation-repair contractor directory for comparing local specialists, regional soil notes, and typical cost ranges.";

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function organizationId(siteUrl: string): string {
  return `${siteUrl}/#organization`;
}

export function websiteId(siteUrl: string): string {
  return `${siteUrl}/#website`;
}

export function homepageJsonLd(siteUrl: string) {
  const origin = siteUrl.replace(/\/$/, "");
  const orgId = organizationId(origin);
  const pages = [
    { name: "Contractor directory", path: "/directory" },
    { name: "About LevelLine Pros", path: "/about" },
    ...STATE_GUIDES.map((state) => ({
      name: `${state.state} foundation repair contractors`,
      path: `/states/${state.slug}`,
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_NAME,
        url: origin,
        logo: {
          "@type": "ImageObject",
          url: `${origin}/icon-512.png`,
          width: 512,
          height: 512,
        },
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "WebSite",
        "@id": websiteId(origin),
        name: SITE_NAME,
        url: origin,
        description: SITE_DESCRIPTION,
        publisher: { "@id": orgId },
      },
      {
        "@type": "ItemList",
        "@id": `${origin}/#directory-pages`,
        name: "LevelLine Pros directory pages",
        numberOfItems: pages.length,
        itemListElement: pages.map((page, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: page.name,
          url: `${origin}${page.path}`,
        })),
      },
    ],
  };
}
