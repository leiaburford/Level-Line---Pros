create table if not exists admin_login_attempts (
  id serial primary key,
  client_key text not null,
  attempted_at timestamptz not null default now()
);

create index if not exists admin_login_attempts_client_idx
  on admin_login_attempts (client_key, attempted_at desc);
