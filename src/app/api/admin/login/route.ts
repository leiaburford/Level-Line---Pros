import { adminCookieName, createAdminSession, getAdminToken, tokensMatch } from "@/lib/auth";

export async function POST(request: Request) {
  const expected = await getAdminToken();
  if (!expected) {
    return Response.json({ error: "Admin access is not configured." }, { status: 503 });
  }
  const body = (await request.json()) as { token?: string };
  const token = String(body.token ?? "");
  if (!tokensMatch(token, expected)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const session = await createAdminSession();
  const response = Response.json({ ok: true });
  response.headers.append(
    "set-cookie",
    `${adminCookieName()}=${session}; Path=/; HttpOnly; SameSite=Lax; Max-Age=43200${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
  );
  return response;
}
