import { sql } from "./db";
import { asStringArray, nullableBoolean, nullableNumber } from "./format";
import type { Contractor, DirectoryFilters, Lead } from "./types";

type ContractorRow = Omit<Contractor, "specialties" | "problem_types" | "rating"> & {
  specialties: unknown;
  problem_types: unknown;
  rating: string | number | null;
};

function mapContractor(row: ContractorRow): Contractor {
  return {
    ...row,
    specialties: asStringArray(row.specialties),
    problem_types: asStringArray(row.problem_types),
    rating: nullableNumber(row.rating),
    cost_min: nullableNumber(row.cost_min),
    cost_max: nullableNumber(row.cost_max),
    warranty_years: nullableNumber(row.warranty_years),
    licensed: nullableBoolean(row.licensed),
    insured: nullableBoolean(row.insured),
    review_count: Number(row.review_count ?? 0),
    years_in_business: nullableNumber(row.years_in_business),
  };
}

export async function listContractors(filters: DirectoryFilters = {}): Promise<Contractor[]> {
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (filters.state) {
    params.push(filters.state.toUpperCase());
    clauses.push(`state_code = $${params.length}`);
  }
  if (filters.city) {
    params.push(filters.city);
    clauses.push(`lower(city) = lower($${params.length})`);
  }
  if (filters.service) {
    params.push(JSON.stringify([filters.service]));
    clauses.push(`specialties @> $${params.length}::jsonb`);
  }
  if (filters.problem) {
    params.push(JSON.stringify([filters.problem]));
    clauses.push(`problem_types @> $${params.length}::jsonb`);
  }
  if (filters.warranty) {
    params.push(Number(filters.warranty));
    clauses.push(`warranty_years >= $${params.length}`);
  }
  if (filters.verified === "1") {
    clauses.push("verified = true");
  }
  if (filters.featured === "1") {
    clauses.push("(featured = true or exclusive_city_sponsor = true)");
  }
  if (filters.q) {
    const q = filters.q.trim();
    params.push(`%${q}%`);
    const like = `$${params.length}`;
    params.push(q);
    const exact = `$${params.length}`;
    clauses.push(
      `(name ilike ${like} or city ilike ${like} or state ilike ${like} or zip = ${exact} or state_code ilike ${exact})`,
    );
  }

  const where = clauses.length ? `where ${clauses.join(" and ")}` : "";
  const rows = await sql<ContractorRow>(
    `select * from contractors ${where}
     order by exclusive_city_sponsor desc, featured desc, verified desc, rating desc nulls last, name asc`,
    params,
  );
  return rows.map(mapContractor);
}

export async function getContractorBySlug(slug: string): Promise<Contractor | null> {
  const rows = await sql<ContractorRow>("select * from contractors where slug = $1 limit 1", [slug]);
  return rows[0] ? mapContractor(rows[0]) : null;
}

export async function getFeaturedContractors(limit = 6): Promise<Contractor[]> {
  const rows = await sql<ContractorRow>(
    `select * from contractors
     where featured = true or exclusive_city_sponsor = true
     order by exclusive_city_sponsor desc, featured desc, rating desc nulls last
     limit $1`,
    [limit],
  );
  return rows.map(mapContractor);
}

export async function getContractorsByState(stateCode: string): Promise<Contractor[]> {
  return listContractors({ state: stateCode });
}

export async function getContractorsByCity(stateCode: string, city: string): Promise<Contractor[]> {
  return listContractors({ state: stateCode, city });
}

export async function listLeads(): Promise<Lead[]> {
  return sql<Lead>("select * from leads order by created_at desc");
}

export async function insertLead(input: {
  contractorId: number | null;
  contractorSlug: string | null;
  contractorName: string | null;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  problemType: string;
  details?: string;
}): Promise<Lead> {
  const rows = await sql<Lead>(
    `insert into leads (
      contractor_id, contractor_slug, contractor_name, name, email, phone,
      address, city, state, zip, problem_type, details
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
    returning *`,
    [
      input.contractorId,
      input.contractorSlug,
      input.contractorName,
      input.name,
      input.email,
      input.phone,
      input.address ?? null,
      input.city ?? null,
      input.state ?? null,
      input.zip ?? null,
      input.problemType,
      input.details ?? null,
    ],
  );
  return rows[0];
}

export async function recentLeadCount(email: string): Promise<number> {
  const rows = await sql<{ count: string }>(
    `select count(*)::text as count from leads
     where lower(email) = lower($1) and created_at > now() - interval '1 hour'`,
    [email],
  );
  return Number(rows[0]?.count ?? 0);
}
