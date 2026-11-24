import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import AuthBox from "./AuthBox.jsx";
import { API_URL, getHealth, getRecipes, addRecipe, deleteRecipe } from "./api.js";
import ConnectionPanel from "./components/ConnectionPanel.jsx";
import Problem from "./components/Problem.jsx";
import RecipeList from "./components/RecipeList.jsx";
import AddRecipeForm from "./components/AddRecipeForm.jsx";

export default function App() {
  // The Three States Pattern: every async screen is loading, error, OR ready.
  const [status, setStatus] = useState("loading");
  const [problem, setProblem] = useState(null);
  const [health, setHealth] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [session, setSession] = useState(null);
  const [notice, setNotice] = useState("");

  // Supabase calls this on page load, on log in, and on log out.
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      console.log(event);
      setSession(session);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function load() {
    if (!API_URL) {
      setProblem({ kind: "missing-url" });
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const [healthData, recipeData] = await Promise.all([getHealth(), getRecipes()]);
      setHealth(healthData);
      setRecipes(recipeData);
      setStatus("ready");
    } catch (error) {
      setProblem({ kind: error.kind, message: error.message });
      setStatus("error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(recipe) {
    const saved = await addRecipe(recipe); // throws on a 400, the form shows the message
    setRecipes((current) => [...current, saved]);
  }

  async function handleDelete(id) {
    setNotice("");
    try {
      await deleteRecipe(id);
      setRecipes((current) => current.filter((recipe) => recipe.id !== id));
    } catch (error) {
      setNotice(`Could not remove it: ${error.message}`); // 401 or 404 from the API
    }
  }

  return (
    <div className="page">
      <header className="top">
        <h1>Recipe Box</h1>
        <p className="sub">A React site talking to your own Express API</p>
        {session ? (
          <p className="who">
            Logged in as {session.user.email}{" "}
            <button className="ghost small" onClick={() => supabase.auth.signOut()}>
              Log out
            </button>
          </p>
        ) : (
          <AuthBox />
        )}
      </header>

      <ConnectionPanel health={health} status={status} />

      {status === "loading" && <p className="loading">Asking the API for recipes...</p>}

      {status === "error" && <Problem problem={problem} onRetry={load} />}

      {status === "ready" && (
        <main className="grid">
          <section>
            <h2>
              Recipes <span className="count">{recipes.length}</span>
            </h2>
            {notice && <p className="form-error">{notice}</p>}
            <RecipeList recipes={recipes} onDelete={handleDelete} />
          </section>
          <aside>
            <h2>Add a recipe</h2>
            {session ? <AddRecipeForm onAdd={handleAdd} /> : <p className="empty">Log in to add a recipe.</p>}
          </aside>
        </main>
      )}
    </div>
  );
}
