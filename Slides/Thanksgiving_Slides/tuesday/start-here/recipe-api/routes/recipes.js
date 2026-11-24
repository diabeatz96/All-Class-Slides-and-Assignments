// routes/recipes.js: the navigator. Owns req and res, picks status codes,
// and asks the service for data. It never talks to Supabase directly.

import { Router } from "express";
import { checkId, validateRecipe } from "../middleware/validate.js";
import { requireAuth } from "../middleware/require-auth.js";
import { listRecipes, getRecipe, createRecipe, deleteRecipe } from "../services/recipes.js";

const router = Router();

// GET /api/recipes   (anyone can read)
router.get("/", async (req, res) => {
  res.json(await listRecipes());
});

// GET /api/recipes/3   (anyone can read)
router.get("/:id", checkId, async (req, res) => {
  const recipe = await getRecipe(req.recipeId);
  if (!recipe) return res.status(404).json({ error: `No recipe with id ${req.recipeId}` });
  res.json(recipe);
});

// POST /api/recipes   (login required)
// The owner comes from the TOKEN (req.user), never from the body.
router.post("/", requireAuth, validateRecipe, async (req, res) => {
  res.status(201).json(await createRecipe({ ...req.recipe, user_id: req.user.id }));
});

// DELETE /api/recipes/3   (login required, and it has to be yours)
router.delete("/:id", requireAuth, checkId, async (req, res) => {
  const deleted = await deleteRecipe(req.recipeId, req.user.id);
  if (!deleted) return res.status(404).json({ error: "Recipe not found" });
  res.status(204).end();
});

export default router;
