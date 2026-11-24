// services/recipes-supabase.js: the cook, using your real Supabase table.
// No req, no res, no status codes. Just "get me the data" and "save this".

import { supabase } from "../data/supabase.js";

const COLUMNS = "id, name, cuisine, minutes, tags, created_at";

export async function listRecipes() {
  const { data, error } = await supabase.from("recipes").select(COLUMNS).order("id");
  if (error) throw error;
  return data;
}

export async function getRecipe(id) {
  const { data, error } = await supabase.from("recipes").select(COLUMNS).eq("id", id).maybeSingle();
  if (error) throw error;
  return data; // null when there is no recipe with that id
}

export async function createRecipe(recipe) {
  const { data, error } = await supabase.from("recipes").insert(recipe).select(COLUMNS).single();
  if (error) throw error;
  return data;
}

export async function deleteRecipe(id, userId) {
  const { data, error } = await supabase
    .from("recipes")
    .delete()
    .eq("id", id)
    .eq("user_id", userId) // only if it is yours
    .select("id");
  if (error) throw error;
  return data.length > 0; // true if something was deleted
}
