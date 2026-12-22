export const SPECIALTIES = [
  "Foundation Repair",
  "Foundation Crack Repair",
  "Slab Piering",
  "Push Piers",
  "Helical Piers",
  "Foundation Piers",
  "Helical/Push Piers",
  "Pier & Beam Repair",
  "House Leveling",
  "Concrete Leveling",
  "Mudjacking/PolyLevel",
  "Basement Waterproofing",
  "Crawl Space Repair",
  "Crawlspace Encapsulation",
  "French Drains",
  "Drainage",
  "Bowed Wall Repair",
] as const;

export const PROBLEM_TYPES = [
  "Cracked Slab",
  "Foundation Cracks",
  "Uneven Floors",
  "Sagging Floors",
  "Settled Foundation",
  "Settled Driveway",
  "Settled Concrete",
  "Bowing Walls",
  "Bowed Walls",
  "Wet Basement",
  "Basement Water",
  "Crawlspace Moisture",
  "Drainage Problems",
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
  zip: string | null;
  phone: string | null;
  website: string | null;
  email: string | null;
  specialties: string[];
  problem_types: string[];
  cost_min: number | null;
  cost_max: number | null;
  warranty_years: number | null;
  licensed: boolean | null;
  insured: boolean | null;
  verified: boolean;
  featured: boolean;
  exclusive_city_sponsor: boolean;
  rating: number | null;
  review_count: number;
  years_in_business: number | null;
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
