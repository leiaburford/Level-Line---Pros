import { sql } from "./db";
import { slugify } from "./format";
import type { Contractor } from "./types";

export async function updateContractorFlags(
  slug: string,
  flags: { verified?: boolean; featured?: boolean; exclusive_city_sponsor?: boolean },
): Promise<void> {
  await sql(
    `update contractors set
      verified = coalesce($2, verified),
      featured = coalesce($3, featured),
      exclusive_city_sponsor = coalesce($4, exclusive_city_sponsor),
      updated_at = now()
     where slug = $1`,
    [slug, flags.verified ?? null, flags.featured ?? null, flags.exclusive_city_sponsor ?? null],
  );
}

export async function upsertContractorFromCsv(row: Record<string, string>): Promise<void> {
  const name = row.name?.trim();
  const city = row.city?.trim();
  const state = row.state?.trim();
  const stateCode = (row.state_code || row.stateCode || "").trim().toUpperCase();
  if (!name || !city || !state || !stateCode) {
    throw new Error("CSV rows need name, city, state, and state_code");
  }
  const slug = (row.slug?.trim() || slugify(`${name}-${city}`)).slice(0, 80);
  const specialties = (row.specialties || "")
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
  const problems = (row.problem_types || "")
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);

  await sql(
    `insert into contractors (
      slug, name, city, state, state_code, zip, phone, website, email,
      specialties, problem_types, cost_min, cost_max, warranty_years,
      licensed, insured, verified, featured, exclusive_city_sponsor,
      rating, review_count, years_in_business, about, sample
    ) values (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24
    )
    on conflict (slug) do update set
      name = excluded.name,
      city = excluded.city,
      state = excluded.state,
      state_code = excluded.state_code,
      zip = excluded.zip,
      phone = excluded.phone,
      website = excluded.website,
      email = excluded.email,
      specialties = excluded.specialties,
      problem_types = excluded.problem_types,
      cost_min = excluded.cost_min,
      cost_max = excluded.cost_max,
      warranty_years = excluded.warranty_years,
      licensed = excluded.licensed,
      insured = excluded.insured,
      verified = excluded.verified,
      featured = excluded.featured,
      exclusive_city_sponsor = excluded.exclusive_city_sponsor,
      about = excluded.about,
      sample = excluded.sample,
      updated_at = now()`,
    [
      slug,
      name,
      city,
      state,
      stateCode,
      blankToNull(row.zip),
      blankToNull(row.phone),
      blankToNull(row.website),
      blankToNull(row.email),
      JSON.stringify(specialties),
      JSON.stringify(problems),
      blankNumber(row.cost_min),
      blankNumber(row.cost_max),
      blankNumber(row.warranty_years),
      blankBoolean(row.licensed),
      blankBoolean(row.insured),
      row.verified === "true",
      row.featured === "true",
      row.exclusive_city_sponsor === "true",
      blankNumber(row.rating),
      blankNumber(row.review_count) ?? 0,
      blankNumber(row.years_in_business),
      row.about?.trim() || "Imported listing.",
      row.sample === "true",
    ],
  );
}

function blankToNull(value: string | undefined): string | null {
  const text = value?.trim() ?? "";
  return text === "" ? null : text;
}

function blankNumber(value: string | undefined): number | null {
  const text = value?.trim() ?? "";
  if (!text) return null;
  const number = Number(text);
  return Number.isFinite(number) ? number : null;
}

function blankBoolean(value: string | undefined): boolean | null {
  const text = value?.trim().toLowerCase() ?? "";
  if (!text) return null;
  if (text === "true") return true;
  if (text === "false") return false;
  return null;
}

export function parseCsv(text: string): Record<string, string>[] {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) return [];
  const headers = splitCsvLine(lines[0]).map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cols = splitCsvLine(line);
    const row: Record<string, string> = {};
    headers.forEach((header, i) => {
      row[header] = cols[i] ?? "";
    });
    return row;
  });
}

function splitCsvLine(line: string): string[] {
  const out: string[] = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (ch === "," && !quoted) {
      out.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  out.push(current);
  return out;
}

function neutralizeCsvCell(value: unknown): string {
  const text = value == null ? "" : String(value);
  if (text.length === 0) return text;
  const first = text[0];
  if (first === "=" || first === "+" || first === "-" || first === "@" || first === "\t" || first === "\r") {
    return `'${text}`;
  }
  return text;
}

export function toCsv(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const escape = (value: unknown) => {
    const text = neutralizeCsvCell(value);
    return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return [headers.join(","), ...rows.map((row) => headers.map((h) => escape(row[h])).join(","))].join("\n");
}

export function contractorOutreachRows(contractors: Contractor[]) {
  return contractors.map((c) => ({
    name: c.name,
    email: c.email,
    phone: c.phone,
    city: c.city,
    state: c.state_code,
    slug: c.slug,
    featured: c.featured,
    exclusive_city_sponsor: c.exclusive_city_sponsor,
    verified: c.verified,
    sample: c.sample,
  }));
}
