create table if not exists public.crm_records (
  collection text not null check (collection in ('venta','cli','prod','mov','compra','cfg','gasto','repo')),
  record_id text not null,
  data jsonb not null,
  updated_at bigint not null default (extract(epoch from now()) * 1000)::bigint,
  deleted boolean not null default false,
  primary key (collection, record_id)
);
create index if not exists crm_records_collection_updated_idx on public.crm_records (collection, updated_at desc);
create table if not exists public.crm_state (
  id smallint primary key default 1 check (id = 1),
  tomb text[] not null default '{}',
  alias jsonb not null default '{}'::jsonb,
  published_at timestamptz not null default now()
);
insert into public.crm_state (id) values (1) on conflict (id) do nothing;
create table if not exists public.crm_sessions (
  token_hash text primary key,
  username text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists crm_sessions_expiry_idx on public.crm_sessions (expires_at);
create table if not exists public.crm_migration_backup (
  file_name text primary key,
  data jsonb not null,
  sha256 text not null,
  created_at timestamptz not null default now()
);
alter table public.crm_records enable row level security;
alter table public.crm_state enable row level security;
alter table public.crm_sessions enable row level security;
alter table public.crm_migration_backup enable row level security;
revoke all on public.crm_records, public.crm_state, public.crm_sessions, public.crm_migration_backup from anon, authenticated;
grant all on public.crm_records, public.crm_state, public.crm_sessions, public.crm_migration_backup to service_role;
create or replace function public.crm_add_tombstone(p_id text)
returns void
language sql
security invoker
set search_path = ''
as $$
  update public.crm_state
  set tomb = array(select distinct x from unnest(tomb || array[p_id]) as x),
      published_at = now()
  where id = 1;
$$;
revoke all on function public.crm_add_tombstone(text) from public, anon, authenticated;
grant execute on function public.crm_add_tombstone(text) to service_role;
