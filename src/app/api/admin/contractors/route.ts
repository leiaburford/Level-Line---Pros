import { updateContractorFlags } from "@/lib/admin";
import { isAdminRequest, sameOriginOk } from "@/lib/auth";

export async function PATCH(request: Request) {
  if (!(await isAdminRequest()) || !sameOriginOk(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as {
    slug?: string;
    verified?: boolean;
    featured?: boolean;
    exclusive_city_sponsor?: boolean;
  };
  if (!body.slug) {
    return Response.json({ error: "Missing slug" }, { status: 400 });
  }
  await updateContractorFlags(body.slug, body);
  return Response.json({ ok: true });
}
