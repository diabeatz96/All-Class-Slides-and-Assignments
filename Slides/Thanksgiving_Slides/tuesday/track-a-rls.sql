-- =====================================================================
-- CSC 436 | Week 13 | Track A: Row Level Security for the recipes table
-- Supabase dashboard: SQL Editor, New query, paste ALL of this, Run.
-- Safe to run again: every policy is dropped first if it already exists.
-- =====================================================================

-- 0. RLS has been ON since Week 10 (with zero policies, so nothing was
--    allowed except the secret key). This line is here in case yours is off.
alter table public.recipes enable row level security;

-- 1. New recipes get an owner automatically: the user id inside the
--    caller's token. auth.uid() reads it. No token, no id.
alter table public.recipes
  alter column user_id set default auth.uid();

-- 2. Week 10 took every key away from the two publishable-key roles.
--    Give some back. The policies below decide WHICH rows they get.
--      anon          = publishable key, nobody logged in
--      authenticated = publishable key + a logged-in user's token
grant select on public.recipes to anon, authenticated;
grant insert, update, delete on public.recipes to authenticated;

-- 3. The rules. One policy per action.
--    using      = which EXISTING rows you may touch
--    with check = what a NEW or CHANGED row is allowed to look like
--    (select auth.uid()) is just auth.uid(). The select wrapper is a speed
--    trick Supabase recommends: it runs once per query, not once per row.

drop policy if exists "Anyone can read recipes" on public.recipes;
create policy "Anyone can read recipes"
  on public.recipes for select
  to anon, authenticated
  using (true);

drop policy if exists "Users add their own recipes" on public.recipes;
create policy "Users add their own recipes"
  on public.recipes for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users edit their own recipes" on public.recipes;
create policy "Users edit their own recipes"
  on public.recipes for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users delete their own recipes" on public.recipes;
create policy "Users delete their own recipes"
  on public.recipes for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- 4. Look at what you made: one row per policy.
select policyname, cmd, roles from pg_policies where tablename = 'recipes';
