import {
  adminCookieName,
  adminLoginBlocked,
  clearAdminLoginFailures,
  createAdminSession,
  getAdminToken,
  recordAdminLoginFailure,
  tokensMatch,
} from "@/lib/auth";
import { clip, PUBLIC_BODY_LIMITS, parseJsonObject, readCappedText } from "@/lib/public-write";

export async function POST(request: Request) {
  if (await adminLoginBlocked()) {
    return Response.json({ error: "Too many login attempts. Try again later." }, { status: 429 });
  }

  const expected = await getAdminToken();
  if (!expected) {
    return Response.json({ error: "Admin access is not configured." }, { status: 503 });
  }

  const raw = await readCappedText(request, PUBLIC_BODY_LIMITS.adminLogin);
  if (!raw.ok) return raw.response;
  const body = parseJsonObject(raw.text);
  if (!body) {
    return Response.json({ error: "Send a JSON login request." }, { status: 400 });
  }

  const token = clip(body.token, 200);
  if (!tokensMatch(token, expected)) {
    await recordAdminLoginFailure();
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await clearAdminLoginFailures();
  const session = await createAdminSession();
  const response = Response.json({ ok: true });
  response.headers.append(
    "set-cookie",
    `${adminCookieName()}=${session}; Path=/; HttpOnly; SameSite=Lax; Max-Age=43200${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
  );
  return response;
}
