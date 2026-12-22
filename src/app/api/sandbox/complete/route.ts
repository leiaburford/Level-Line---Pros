import { completeSandboxCheckout } from "@/lib/billing";
import { sameOriginOk } from "@/lib/auth";

export async function POST(request: Request) {
  if (!sameOriginOk(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as { sessionId?: string };
  const sessionId = String(body.sessionId ?? "").trim();
  if (!sessionId) {
    return Response.json({ error: "Missing session." }, { status: 400 });
  }
  const result = await completeSandboxCheckout(sessionId);
  if (!result.ok) {
    return Response.json({ error: result.message }, { status: 400 });
  }
  return Response.json(result);
}
