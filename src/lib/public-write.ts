import { sql } from "./db";

export const PUBLIC_BODY_LIMITS = {
  leads: 8_192,
  applications: 8_192,
  checkout: 4_096,
  sandbox: 1_024,
  adminLogin: 1_024,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function clip(value: unknown, max: number): string {
  return String(value ?? "")
    .trim()
    .slice(0, max);
}

export function isEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_RE.test(value);
}

export async function readCappedText(
  request: Request,
  maxBytes: number,
): Promise<{ ok: true; text: string } | { ok: false; response: Response }> {
  const declared = Number(request.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > maxBytes) {
    return { ok: false, response: Response.json({ error: "Request is too large." }, { status: 413 }) };
  }
  const buffer = await request.arrayBuffer();
  if (buffer.byteLength > maxBytes) {
    return { ok: false, response: Response.json({ error: "Request is too large." }, { status: 413 }) };
  }
  return { ok: true, text: new TextDecoder().decode(buffer) };
}

export function parseJsonObject(text: string): Record<string, unknown> | null {
  try {
    const value = JSON.parse(text) as unknown;
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    return value as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function parseFormBody(text: string, contentType: string): Record<string, string> | null {
  if (contentType.includes("application/x-www-form-urlencoded")) {
    return Object.fromEntries(new URLSearchParams(text).entries());
  }
  return null;
}

export async function publicWriteBlocked(
  route: string,
  limit: number,
  windowSql: string,
): Promise<boolean> {
  const rows = await sql<{ count: string }>(
    `select count(*)::text as count from public_write_attempts
     where route = $1 and attempted_at > now() - ${windowSql}`,
    [route],
  );
  return Number(rows[0]?.count ?? 0) >= limit;
}

export async function recordPublicWrite(route: string): Promise<void> {
  await sql("insert into public_write_attempts (route) values ($1)", [route]);
}

export async function recentCount(query: string, params: unknown[]): Promise<number> {
  const rows = await sql<{ count: string }>(query, params);
  return Number(rows[0]?.count ?? 0);
}
