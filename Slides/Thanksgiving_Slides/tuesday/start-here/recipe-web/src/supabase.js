// src/supabase.js: the website's connection to Supabase Auth.
// The publishable key is safe in the browser. The secret key never goes here.
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);
