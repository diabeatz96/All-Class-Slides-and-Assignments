START HERE: the Recipe Box code exactly as Thursday (Nov 12) ended.
Login, the bouncer (requireAuth), recipes stamped with user_id, and delete only your own.

Set it up (also on page 1 of the Track Lab Guide):
  1. recipe-api: copy .env.example to .env. Fill in SUPABASE_URL and SUPABASE_SECRET_KEY.
  2. recipe-web/.env.development: fill in VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.
  3. Supabase: Authentication, Sign In / Providers, Email: turn Confirm email off.
  4. Supabase SQL Editor, if you never ran it:
       alter table recipes add column user_id uuid references auth.users (id);
  5. npm install and npm run dev in both folders. Sign up on the site.
