import { sql } from "@/lib/db";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  let data: Record<string, string> = {};
  if (contentType.includes("application/json")) {
    data = (await request.json()) as Record<string, string>;
  } else {
    const form = await request.formData();
    data = Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)]));
  }

  const companyName = data.companyName?.trim();
  const contactName = data.contactName?.trim();
  const email = data.email?.trim();
  const phone = data.phone?.trim();
  const city = data.city?.trim();
  const state = data.state?.trim();
  if (!companyName || !contactName || !email || !phone || !city || !state) {
    return Response.json({ error: "All company contact fields are required." }, { status: 400 });
  }

  await sql(
    `insert into listing_applications (company_name, contact_name, email, phone, city, state, specialties, notes)
     values ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [companyName, contactName, email, phone, city, state, data.specialties ?? null, data.notes ?? null],
  );

  if (contentType.includes("application/json")) {
    return Response.json({ ok: true });
  }
  return Response.redirect(new URL("/for-contractors?applied=1", request.url), 303);
}
