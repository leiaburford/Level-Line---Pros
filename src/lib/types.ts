export const SPECIALTIES = [
  "Slab Piering",
  "Helical/Push Piers",
  "Mudjacking/PolyLevel",
  "Basement Waterproofing",
  "Crawlspace Encapsulation",
  "French Drains",
] as const;

export const PROBLEM_TYPES = [
  "Cracked Slab",
  "Bowing Walls",
  "Wet Basement",
  "Uneven Floors",
  "Crawlspace Moisture",
] as const;

export type Specialty = (typeof SPECIALTIES)[number];
export type ProblemType = (typeof PROBLEM_TYPES)[number];

export type Contractor = {
  id: number;
  slug: string;
  name: string;
  city: string;
  state: string;
  state_code: string;
  zip: string;
  phone: string;
  website: string | null;
  email: string;
  specialties: string[];
  problem_types: string[];
  cost_min: number;
  cost_max: number;
  warranty_years: number;
  licensed: boolean;
  insured: boolean;
  verified: boolean;
  featured: boolean;
  exclusive_city_sponsor: boolean;
  rating: number | null;
  review_count: number;
  years_in_business: number;
  about: string;
  sample: boolean;
};

export type Lead = {
  id: number;
  contractor_id: number | null;
  contractor_slug: string | null;
  contractor_name: string | null;
  name: string;
  email: string;
  phone: string;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  problem_type: string;
  details: string | null;
  created_at: string;
};

export type DirectoryFilters = {
  q?: string;
  state?: string;
  city?: string;
  service?: string;
  warranty?: string;
  verified?: string;
  featured?: string;
  problem?: string;
};
