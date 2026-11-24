import { useState } from "react";

const EMPTY = { name: "", cuisine: "", minutes: "", tags: "" };

export default function AddRecipeForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onAdd({
        name: form.name,
        cuisine: form.cuisine,
        minutes: Number(form.minutes),
        tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      });
      setForm(EMPTY);
    } catch (err) {
      setError(err.message); // the API's own message, like "cuisine is required"
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Name
        <input name="name" value={form.name} onChange={update} placeholder="Bagel with lox" />
      </label>
      <label>
        Cuisine
        <input name="cuisine" value={form.cuisine} onChange={update} placeholder="New York" />
      </label>
      <label>
        Minutes
        <input name="minutes" type="number" min="1" value={form.minutes} onChange={update} placeholder="10" />
      </label>
      <label>
        Tags (comma separated)
        <input name="tags" value={form.tags} onChange={update} placeholder="breakfast, quick" />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Add recipe"}
      </button>
    </form>
  );
}
