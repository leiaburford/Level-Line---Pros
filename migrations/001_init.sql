create table if not exists contractors (
  id serial primary key,
  slug text unique not null,
  name text not null,
  city text not null,
  state text not null,
  state_code text not null,
  zip text not null,
  phone text not null,
  website text,
  email text not null,
  specialties jsonb not null default '[]'::jsonb,
  problem_types jsonb not null default '[]'::jsonb,
  cost_min integer not null,
  cost_max integer not null,
  warranty_years integer not null,
  licensed boolean not null default true,
  insured boolean not null default true,
  verified boolean not null default false,
  featured boolean not null default false,
  exclusive_city_sponsor boolean not null default false,
  rating numeric(2,1),
  review_count integer not null default 0,
  years_in_business integer not null default 1,
  about text not null,
  sample boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists contractors_state_city_idx on contractors (state_code, city);
create index if not exists contractors_featured_idx on contractors (featured, exclusive_city_sponsor);

create table if not exists leads (
  id serial primary key,
  contractor_id integer references contractors(id) on delete set null,
  contractor_slug text,
  contractor_name text,
  name text not null,
  email text not null,
  phone text not null,
  address text,
  city text,
  state text,
  zip text,
  problem_type text not null,
  details text,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_idx on leads (created_at desc);

create table if not exists checkout_sessions (
  id text primary key,
  contractor_slug text not null,
  contact_email text not null,
  tier text not null,
  status text not null,
  stripe_session_id text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists listing_applications (
  id serial primary key,
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  state text not null,
  specialties text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists app_kv (
  name text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);
