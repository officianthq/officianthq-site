-- Officiant HQ — traffic analytics schema
-- Run once in Supabase SQL editor, after schema.sql.

create table if not exists pageviews (
  id bigint generated always as identity primary key,
  path text not null,
  referrer text,
  utm_source text,
  created_at timestamptz not null default now()
);

create index if not exists pageviews_created_at_idx on pageviews (created_at);
create index if not exists pageviews_path_idx on pageviews (path);

alter table pageviews enable row level security;

-- Anyone (the site visitor's browser) can insert a pageview record.
create policy "public insert pageviews"
  on pageviews for insert
  with check (true);

-- Only the logged-in admin can read pageview data.
create policy "admin read pageviews"
  on pageviews for select
  using (auth.role() = 'authenticated');
