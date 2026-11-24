// services/recipes.js: picks which cook the routes talk to.
//
// Supabase keys set?  -> recipes-supabase.js (your real table)
// No keys?            -> recipes-sample.js   (8 built-in recipes)
//
// The routes import from THIS file, so they never change either way.
// That is Tuesday's route/service split paying off.

import { config } from "../config/env.js";
import * as fromSupabase from "./recipes-supabase.js";
import * as fromSample from "./recipes-sample.js";

const source = config.useSupabase ? fromSupabase : fromSample;

export const { listRecipes, getRecipe, createRecipe, deleteRecipe } = source;
