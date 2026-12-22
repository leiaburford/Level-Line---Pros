import { sql } from "@/lib/db";
import { notifyLead } from "@/lib/notify";
import {
  clip,
  isEmail,
  PUBLIC_BODY_LIMITS,
  parseFormBody,
  parseJsonObject,
  publicWriteBlocked,
  readCappedText,
  recentCount,
  recordPublicWrite,
} from "@/lib/public-write";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  const raw = await readCappedText(request, PUBLIC_BODY_LIMITS.applications);
  if (!raw.ok) return raw.response;

  let data: Record<string, string> = {};
  if (contentType.includes("application/json")) {
    const body = parseJsonObject(raw.text);
    if (!body) {
      return Response.json({ error: "Send a JSON listing request." }, { status: 400 });
    }
    data = Object.fromEntries(Object.entries(body).map(([key, value]) => [key, String(value ?? "")]));
  } else {
    const form = parseFormBody(raw.text, contentType);
    if (!form) {
      return Response.json({ error: "Send the listing request as a form." }, { status: 400 });
    }
    data = form;
  }

  const companyName = clip(data.companyName, 120);
  const contactName = clip(data.contactName, 120);
  const email = clip(data.email, 254).toLowerCase();
  const phone = clip(data.phone, 40);
  const city = clip(data.city, 80);
  const state = clip(data.state, 40);
  const specialties = clip(data.specialties, 300);
  const notes = clip(data.notes, 2000);

  if (!companyName || !contactName || !email || !phone || !city || !state) {
    return Response.json({ error: "All company contact fields are required." }, { status: 400 });
  }
  if (!isEmail(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (await publicWriteBlocked("applications", 20, "interval '1 hour'")) {
    return Response.json({ error: "Listing requests are paused. Try again later." }, { status: 429 });
  }
  if (
    (await recentCount(
      `select count(*)::text as count from listing_applications
       where lower(email) = lower($1) and created_at > now() - interval '1 hour'`,
      [email],
    )) >= 3
  ) {
    return Response.json({ error: "Too many listing requests from this email. Try again later." }, { status: 429 });
  }

  await recordPublicWrite("applications");
  await sql(
    `insert into listing_applications (company_name, contact_name, email, phone, city, state, specialties, notes)
     values ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [companyName, contactName, email, phone, city, state, specialties || null, notes || null],
  );

  await notifyLead({
    kind: "application",
    payload: {
      companyName,
      contactName,
      email,
      phone,
      city,
      state,
      specialties: specialties || null,
      notes: notes || null,
    },
  });

  if (contentType.includes("application/json")) {
    return Response.json({ ok: true });
  }
  return Response.redirect(new URL("/for-contractors?applied=1", request.url), 303);
}
