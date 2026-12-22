import { readFile, writeFile } from "node:fs/promises";

function splitCsvLine(line) {
  const out = [];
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

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter((line) => line.trim());
  const headers = splitCsvLine(lines[0]).map((header) => header.trim());
  return lines.slice(1).map((line) => {
    const cols = splitCsvLine(line);
    const row = {};
    headers.forEach((header, index) => {
      row[header] = cols[index] ?? "";
    });
    return row;
  });
}

function sqlString(value) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

function sqlNullable(value) {
  const text = String(value ?? "").trim();
  return text === "" ? "null" : sqlString(text);
}

function sqlNumber(value) {
  const text = String(value ?? "").trim();
  if (text === "") return "null";
  const number = Number(text);
  if (!Number.isFinite(number)) return "null";
  return String(number);
}

function sqlBool(value, fallback = "false") {
  const text = String(value ?? "").trim().toLowerCase();
  if (text === "") return "null";
  if (text === "true") return "true";
  if (text === "false") return "false";
  return fallback;
}

function pipeJson(value) {
  const items = String(value ?? "")
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
  return `${sqlString(JSON.stringify(items))}::jsonb`;
}

const rows = parseCsv(await readFile("data/verified-listings.csv", "utf8"));
if (rows.length !== 36) {
  throw new Error(`Expected 36 verified listings, found ${rows.length}`);
}

const values = rows
  .map((row) => {
    return `(${[
      sqlString(row.slug.trim()),
      sqlString(row.name.trim()),
      sqlString(row.city.trim()),
      sqlString(row.state.trim()),
      sqlString(row.state_code.trim().toUpperCase()),
      sqlNullable(row.zip),
      sqlNullable(row.phone),
      sqlNullable(row.website),
      sqlNullable(row.email),
      pipeJson(row.specialties),
      pipeJson(row.problem_types),
      sqlNumber(row.cost_min),
      sqlNumber(row.cost_max),
      sqlNumber(row.warranty_years),
      sqlBool(row.licensed),
      sqlBool(row.insured),
      sqlBool(row.verified, "false"),
      sqlBool(row.featured, "false"),
      sqlBool(row.exclusive_city_sponsor, "false"),
      "null",
      "0",
      "null",
      sqlString(row.about.trim()),
      "false",
    ].join(", ")})`;
  })
  .join(",\n");

const insertSql = `insert into contractors (
  slug, name, city, state, state_code, zip, phone, website, email,
  specialties, problem_types, cost_min, cost_max, warranty_years,
  licensed, insured, verified, featured, exclusive_city_sponsor,
  rating, review_count, years_in_business, about, sample
) values
${values}`;

await writeFile(
  "migrations/002_seed.sql",
  `-- Verified contractor listings for LevelLine Pros.
${insertSql}
on conflict (slug) do nothing;
`,
);

await writeFile(
  "migrations/006_replace_sample_listings.sql",
  `-- Remove fictional sample listings and seed the verified contractor set.
-- Existing non-sample rows, including later admin edits and paid claims, are preserved.
delete from contractors where sample = true;

${insertSql}
on conflict (slug) do nothing;
`,
);

console.log(`wrote ${rows.length} verified contractors`);
