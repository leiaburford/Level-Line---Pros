import { getSiteUrl } from "@/lib/site";

export default async function robots() {
  const base = await getSiteUrl();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin"] },
    sitemap: base ? `${base}/sitemap.xml` : "/sitemap.xml",
  };
}
