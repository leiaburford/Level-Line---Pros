import { adminCookieName, sameOriginOk } from "@/lib/auth";

export async function POST(request: Request) {
  if (!sameOriginOk(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const response = Response.json({ ok: true });
  response.headers.append("set-cookie", `${adminCookieName()}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
  return response;
}
