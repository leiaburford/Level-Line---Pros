import { parseCsv, upsertContractorFromCsv } from "@/lib/admin";
import { isAdminRequest, sameOriginOk } from "@/lib/auth";

export async function POST(request: Request) {
  if (!(await isAdminRequest()) || !sameOriginOk(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "CSV file required" }, { status: 400 });
  }
  if (file.size > 1_000_000) {
    return Response.json({ error: "CSV is too large" }, { status: 400 });
  }
  const rows = parseCsv(await file.text());
  if (rows.length > 500) {
    return Response.json({ error: "Import is limited to 500 rows" }, { status: 400 });
  }
  for (const row of rows) {
    await upsertContractorFromCsv(row);
  }
  return Response.json({ imported: rows.length });
}
