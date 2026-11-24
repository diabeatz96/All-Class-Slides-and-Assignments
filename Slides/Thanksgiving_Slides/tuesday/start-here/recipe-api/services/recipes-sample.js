// services/recipes-sample.js: the cook, using a plain array in memory.
// Same function names and same answers as the Supabase version,
// so the routes cannot tell the difference.
//
// Heads up: on Vercel this array starts fresh whenever Vercel starts a new copy
// of the API, so recipes you add here will not stick around. Supabase fixes that.

import { sampleRecipes } from "../data/sample-recipes.js";

let recipes = sampleRecipes.map((recipe) => ({ ...recipe, tags: [...recipe.tags] }));
let nextId = recipes.length + 1;

export async function listRecipes() {
  return recipes;
}

export async function getRecipe(id) {
  return recipes.find((recipe) => recipe.id === id) ?? null;
}

export async function createRecipe(recipe) {
  const saved = { id: nextId++, ...recipe };
  recipes.push(saved);
  return saved;
}

export async function deleteRecipe(id, userId) {
  const before = recipes.length;
  recipes = recipes.filter((recipe) => !(recipe.id === id && recipe.user_id === userId));
  return recipes.length < before;
}
