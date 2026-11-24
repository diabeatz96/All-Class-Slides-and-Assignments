export default function RecipeList({ recipes, onDelete }) {
  if (recipes.length === 0) return <p className="empty">No recipes yet. Add one.</p>;

  return (
    <ul className="cards">
      {recipes.map((recipe) => (
        <li key={recipe.id} className="card">
          <div className="card-top">
            <h3>{recipe.name}</h3>
            <button className="ghost small" onClick={() => onDelete(recipe.id)} aria-label={`Remove ${recipe.name}`}>
              Remove
            </button>
          </div>
          <p className="meta">
            {recipe.cuisine} &middot; {recipe.minutes} min
          </p>
          <div className="tags">
            {recipe.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
