create table if not exists public_write_attempts (
  id serial primary key,
  route text not null,
  attempted_at timestamptz not null default now()
);

create index if not exists public_write_attempts_route_idx
  on public_write_attempts (route, attempted_at desc);

create index if not exists leads_email_created_idx
  on leads (lower(email), created_at desc);

create index if not exists listing_applications_email_created_idx
  on listing_applications (lower(email), created_at desc);

create index if not exists checkout_sessions_email_created_idx
  on checkout_sessions (lower(contact_email), created_at desc);
