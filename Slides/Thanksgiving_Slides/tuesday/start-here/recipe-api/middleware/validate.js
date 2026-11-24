// middleware/validate.js: bouncers that check a request before the route runs.

// /api/recipes/7 is fine. /api/recipes/two is not.
export function checkId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(404).json({ error: `No recipe with id "${req.params.id}"` });
  }
  req.recipeId = id;
  next();
}

// A new recipe needs a name, a cuisine, and minutes. Tags are optional.
export function validateRecipe(req, res, next) {
  const { name, cuisine, minutes, tags = [] } = req.body ?? {};

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "name is required" });
  }
  if (typeof cuisine !== "string" || cuisine.trim() === "") {
    return res.status(400).json({ error: "cuisine is required" });
  }
  if (!Number.isInteger(minutes) || minutes <= 0) {
    return res.status(400).json({ error: "minutes must be a whole number greater than 0" });
  }
  if (!Array.isArray(tags) || !tags.every((tag) => typeof tag === "string")) {
    return res.status(400).json({ error: "tags must be a list of words" });
  }

  req.recipe = {
    name: name.trim(),
    cuisine: cuisine.trim(),
    minutes,
    tags: tags.map((tag) => tag.trim()).filter(Boolean),
  };
  next();
}
