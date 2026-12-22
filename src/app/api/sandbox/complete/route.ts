import { completeSandboxCheckout } from "@/lib/billing";
import { sameOriginOk } from "@/lib/auth";
import {
  clip,
  PUBLIC_BODY_LIMITS,
  parseJsonObject,
  publicWriteBlocked,
  readCappedText,
  recordPublicWrite,
} from "@/lib/public-write";

export async function POST(request: Request) {
  if (!sameOriginOk(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const raw = await readCappedText(request, PUBLIC_BODY_LIMITS.sandbox);
  if (!raw.ok) return raw.response;
  const body = parseJsonObject(raw.text);
  if (!body) {
    return Response.json({ error: "Send a JSON preview checkout request." }, { status: 400 });
  }
  const sessionId = clip(body.sessionId, 80);
  if (!sessionId) {
    return Response.json({ error: "Missing session." }, { status: 400 });
  }
  if (await publicWriteBlocked("sandbox", 30, "interval '1 hour'")) {
    return Response.json({ error: "Preview checkout is paused. Try again later." }, { status: 429 });
  }
  await recordPublicWrite("sandbox");
  const result = await completeSandboxCheckout(sessionId);
  if (!result.ok) {
    return Response.json({ error: result.message }, { status: 400 });
  }
  return Response.json(result);
}
