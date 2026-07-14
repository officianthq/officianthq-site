-- Officiant HQ — comments schema
-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query).

create extension if not exists pgcrypto;

create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  post_slug text not null,
  author_name text not null,
  body text not null,
  parent_id uuid references comments(id) on delete cascade,
  is_author boolean not null default false,
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists comments_post_slug_idx on comments (post_slug);

alter table comments enable row level security;

-- Anyone can read approved comments.
create policy "public read approved comments"
  on comments for select
  using (approved = true);

-- Anyone can submit a comment, but cannot mark themselves as the author or pre-approve it.
-- (approved defaults to true here for MVP — flip the default to false and add a moderation
-- step in the admin panel if you want to review before comments go live.)
create policy "public insert comments"
  on comments for insert
  with check (is_author = false);

-- Only an authenticated (logged-in) user — i.e. you, via the admin panel — can update/delete.
create policy "admin update comments"
  on comments for update
  using (auth.role() = 'authenticated');

create policy "admin delete comments"
  on comments for delete
  using (auth.role() = 'authenticated');
