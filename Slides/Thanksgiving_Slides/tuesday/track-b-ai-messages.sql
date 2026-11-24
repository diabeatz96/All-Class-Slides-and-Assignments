-- =====================================================================
-- CSC 436 | Week 13 | Track B: a table for every question and answer
-- Supabase dashboard: SQL Editor, New query, paste ALL of this, Run.
-- Run it once. A second run errors on "create table" because it exists.
-- =====================================================================

create table public.ai_messages (
  id             bigint generated always as identity primary key,
  -- who asked. Deleting the account deletes their history too.
  user_id        uuid not null references auth.users (id) on delete cascade,
  -- which recipe they asked about (optional). Deleting the recipe keeps the chat.
  recipe_id      bigint references public.recipes (id) on delete set null,
  question       text not null,
  answer         text not null,
  model          text not null,
  -- what this answer cost, in tokens, as the AI provider reported it
  input_tokens   integer not null default 0,
  output_tokens  integer not null default 0,
  created_at     timestamptz not null default now()
);

-- Same lock as Week 10: only our API (the secret key) may touch this table.
-- The browser never reads it directly; it asks our API, which checks the token.
alter table public.ai_messages enable row level security;
revoke all on public.ai_messages from anon, authenticated;
grant select, insert, delete on public.ai_messages to service_role;

select 'ai_messages is ready' as status;
