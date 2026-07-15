-- Officiant HQ — allow the admin to post replies (is_author = true) to comments.
-- Run this once in the Supabase SQL editor. The existing "public insert comments"
-- policy only allows is_author = false, so admin replies need their own policy
-- (Postgres RLS combines multiple policies of the same command with OR).

create policy "admin insert reply"
  on comments for insert
  with check (auth.role() = 'authenticated');
