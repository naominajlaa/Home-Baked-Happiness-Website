-- Apply this migration in Supabase before using shared edition management.
create table if not exists public.editions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) > 0),
  period text not null default '',
  active boolean not null default false,
  banner text,
  product_ids jsonb not null default '[]'::jsonb
    check (jsonb_typeof(product_ids) = 'array'),
  created_at timestamptz not null default now()
);

alter table public.editions enable row level security;

drop policy if exists "Public can read active editions" on public.editions;
create policy "Public can read active editions"
  on public.editions
  for select
  to anon, authenticated
  using (
    active
    or (
      auth.role() = 'authenticated'
      and auth.jwt() ->> 'email' = 'naominajlamr@gmail.com'
    )
  );

drop policy if exists "Admin can manage editions" on public.editions;
create policy "Admin can manage editions"
  on public.editions
  for all
  to authenticated
  using (auth.jwt() ->> 'email' = 'naominajlamr@gmail.com')
  with check (auth.jwt() ->> 'email' = 'naominajlamr@gmail.com');

grant select on public.editions to anon, authenticated;
grant insert, update, delete on public.editions to authenticated;
