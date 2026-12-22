import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "./db";

const COOKIE = "llp_admin";

async function kvGet(name: string): Promise<string | null> {
  const rows = await sql<{ value: string }>("select value from app_kv where name = $1", [name]);
  return rows[0]?.value ?? null;
}

async function kvSet(name: string, value: string): Promise<void> {
  await sql(
    `insert into app_kv (name, value, updated_at) values ($1, $2, now())
     on conflict (name) do update set value = excluded.value, updated_at = now()`,
    [name, value],
  );
}

export async function getSessionSecret(): Promise<string> {
  const existing = await kvGet("session_secret");
  if (existing) return existing;
  const secret = randomBytes(32).toString("hex");
  await kvSet("session_secret", secret);
  return (await kvGet("session_secret")) ?? secret;
}

export async function getAdminToken(): Promise<string | null> {
  const fromEnv = process.env.LEVELLINE_ADMIN_TOKEN?.trim() ?? "";
  if (fromEnv) return fromEnv;
  const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
  if (published) return null;
  const existing = await kvGet("local_admin_token");
  if (existing) return existing;
  const token = randomBytes(18).toString("hex");
  await kvSet("local_admin_token", token);
  return (await kvGet("local_admin_token")) ?? token;
}

export async function adminConfigured(): Promise<boolean> {
  return (await getAdminToken()) !== null;
}

function sign(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export async function createAdminSession(): Promise<string> {
  const secret = await getSessionSecret();
  const exp = Date.now() + 1000 * 60 * 60 * 12;
  const payload = `admin.${exp}`;
  return `${payload}.${sign(secret, payload)}`;
}

export async function verifyAdminSession(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, exp, mac] = parts;
  if (role !== "admin") return false;
  if (Number(exp) < Date.now()) return false;
  const secret = await getSessionSecret();
  const expected = sign(secret, `${role}.${exp}`);
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAdminRequest(): Promise<boolean> {
  const jar = await cookies();
  return verifyAdminSession(jar.get(COOKIE)?.value);
}

export function adminCookieName(): string {
  return COOKIE;
}

export function tokensMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function loginClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const raw = forwarded || request.headers.get("x-real-ip") || "unknown";
  return createHmac("sha256", "levelline-login").update(raw).digest("hex");
}

export async function adminLoginBlocked(request: Request): Promise<boolean> {
  const key = loginClientKey(request);
  const rows = await sql<{ count: string }>(
    `select count(*)::text as count from admin_login_attempts
     where client_key = $1 and attempted_at > now() - interval '15 minutes'`,
    [key],
  );
  return Number(rows[0]?.count ?? 0) >= 5;
}

export async function recordAdminLoginFailure(request: Request): Promise<void> {
  await sql("insert into admin_login_attempts (client_key) values ($1)", [loginClientKey(request)]);
}

export async function clearAdminLoginFailures(request: Request): Promise<void> {
  await sql("delete from admin_login_attempts where client_key = $1", [loginClientKey(request)]);
}

export function sameOriginOk(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  return Boolean(origin) && origin !== "null";
}
