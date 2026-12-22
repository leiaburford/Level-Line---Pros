import { adminCookieName } from "@/lib/auth";

export async function POST() {
  const response = Response.json({ ok: true });
  response.headers.append("set-cookie", `${adminCookieName()}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
  return response;
}
