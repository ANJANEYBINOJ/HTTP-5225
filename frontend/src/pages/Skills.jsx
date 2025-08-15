import { useEffect, useState } from "react";
import {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} from "../services/api";

export default function Skills() {
  const [items, setItems] = useState([]);
  const [loading, setL] = useState(true);
  const [error, setE] = useState(null);

  // form state
  const [name, setName] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [editId, setEditId] = useState(null);

  const load = async () => {
    try {
      setL(true);
      const { data } = await getSkills();
      setItems(Array.isArray(data) ? data : data?.skills || []);
    } catch (e) {
      setE(e);
    } finally {
      setL(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setName("");
    setLevel("Beginner");
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name: name.trim(), level };

    if (!payload.name) return;

    if (editId) {
      const { data } = await updateSkill(editId, payload);
      setItems((prev) => prev.map((s) => (s._id === editId ? data : s)));
    } else {
      const { data } = await createSkill(payload);
      setItems((prev) => [data, ...prev]);
    }
    resetForm();
  };

  const handleEdit = (s) => {
    setEditId(s._id);
    setName(s.name || "");
    setLevel(s.level || "Beginner");
  };

  const handleDelete = async (id) => {
    await deleteSkill(id);
    setItems((prev) => prev.filter((s) => s._id !== id));
    if (editId === id) resetForm();
  };

  if (loading) {
    return (
      <Page>
        <p>Loading skills…</p>
      </Page>
    );
  }

  if (error) {
    return (
      <Page>
        <p className="text-red-600">Failed to load skills. Check API/CORS.</p>
      </Page>
    );
  }

  return (
    <Page title="Skills">
      {/* Add / Edit form */}
      <form onSubmit={handleSubmit} className="rounded-xl border p-4 bg-white shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div className="sm:col-span-2">
            <label className="block text-sm text-slate-700">Skill Name</label>
            <input
              className="w-full mt-1 rounded-md border p-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., JavaScript"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-700">Level</label>
            <select
              className="mt-1 w-full rounded-md border p-2"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Expert</option>
            </select>
          </div>

          <div className="flex gap-2 sm:col-span-3">
            <button className="h-10 px-4 rounded-md bg-slate-900 text-white">
              {editId ? "Update" : "Add"}
            </button>
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="h-10 px-3 rounded-md border"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </form>

      {/* List */}
      <div className="mt-6 flex flex-col gap-3">
        {items.length === 0 ? (
          <p className="text-slate-600">No skills yet. Add your first skill above.</p>
        ) : (
          items.map((s) => (
            <div
              key={s._id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border bg-white p-3"
            >
              <div>
                <span className="font-medium">{s.name}</span>
                {s.level && <span className="opacity-70"> · {s.level}</span>}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(s)}
                  className="px-3 py-2 rounded-md border"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s._id)}
                  className="px-3 py-2 rounded-md bg-red-600 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </Page>
  );
}

/* ---------- Layout wrapper ---------- */
function Page({ title = "Skills", children }) {
  return (
    <main className="mx-auto max-w-screen-lg px-4 py-8">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">{title}</h2>
      {children}
    </main>
  );
}
