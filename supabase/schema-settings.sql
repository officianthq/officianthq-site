-- Officiant HQ — site settings (Google Analytics Measurement ID, and any future
-- admin-editable config). Run this once in the Supabase SQL editor.

create table if not exists site_settings (
  key text primary key,
  value text
);

alter table site_settings enable row level security;

-- Anyone can read settings (the GA snippet needs to load for anonymous visitors).
create policy "public read settings"
  on site_settings for select
  using (true);

-- Only an authenticated (logged-in) user — i.e. you, via the admin panel — can write.
create policy "admin upsert settings"
  on site_settings for insert
  with check (auth.role() = 'authenticated');

create policy "admin update settings"
  on site_settings for update
  using (auth.role() = 'authenticated');
