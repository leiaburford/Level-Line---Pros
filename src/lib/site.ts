import { headers } from "next/headers";

export async function getSiteUrl(): Promise<string> {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ?? "";
  if (fromEnv) return fromEnv;

  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host")?.split(",")[0]?.trim() || headerStore.get("host")?.trim();
  if (!host) return "";
  const proto = headerStore.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  return `${proto}://${host}`;
}
