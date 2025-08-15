import { useEffect, useState } from "react";
import { getProjects, createProject, updateProject, deleteProject } from "../services/api";

export default function Projects() {
  const [items, setItems] = useState([]);
  const [loading, setL] = useState(true);
  const [error, setE] = useState(null);

  // form state
  const empty = { title:"", description:"", link:"", screenshot:"", languages:"" };
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = async () => {
    try {
      setL(true);
      const { data } = await getProjects();
      setItems(data);
    } catch (e) { setE(e); }
    finally { setL(false); }
  };
  useEffect(()=>{ load(); }, []);

  const reset = () => { setForm(empty); setEditId(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      languages: form.languages
        ? form.languages.split(",").map(s => s.trim()).filter(Boolean)
        : [],
    };
    if (editId) {
      const { data } = await updateProject(editId, payload);
      setItems(prev => prev.map(p => p._id === editId ? data : p));
    } else {
      const { data } = await createProject(payload);
      setItems(prev => [data, ...prev]);
    }
    reset();
  };

  const handleEdit = (p) => {
    setEditId(p._id);
    setForm({
      title: p.title || "",
      description: p.description || "",
      link: p.link || "",
      screenshot: p.screenshot || "",
      languages: (p.languages || []).join(", "),
    });
  };

  const handleDelete = async (id) => {
    await deleteProject(id);
    setItems(prev => prev.filter(p => p._id !== id));
    if (editId === id) reset();
  };

  if (loading) return <Page><p>Loading projects…</p></Page>;
  if (error)   return <Page><p className="text-red-600">Failed to load projects.</p></Page>;

  return (
    <Page title="Projects">
      {/* Add / Edit form */}
      <form onSubmit={handleSubmit} className="rounded-xl border p-4 bg-white shadow-sm">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Title">
            <input className="w-full rounded-md border p-2"
              value={form.title} onChange={e=>setForm(f=>({...f, title:e.target.value}))}/>
          </Field>
          <Field label="Project Link">
            <input className="w-full rounded-md border p-2"
              value={form.link} onChange={e=>setForm(f=>({...f, link:e.target.value}))}/>
          </Field>
          <Field label="Screenshot URL">
            <input className="w-full rounded-md border p-2"
              value={form.screenshot} onChange={e=>setForm(f=>({...f, screenshot:e.target.value}))}/>
          </Field>
          <Field label="Languages (comma-separated)">
            <input className="w-full rounded-md border p-2"
              value={form.languages} onChange={e=>setForm(f=>({...f, languages:e.target.value}))}/>
          </Field>
          <Field label="Description" full>
            <textarea className="w-full rounded-md border p-2 min-h-[90px]"
              value={form.description} onChange={e=>setForm(f=>({...f, description:e.target.value}))}/>
          </Field>
        </div>
        <div className="mt-3 flex gap-2">
          <button className="px-4 py-2 rounded-md bg-slate-900 text-white">
            {editId ? "Update Project" : "Add Project"}
          </button>
          {editId && <button type="button" onClick={reset} className="px-4 py-2 rounded-md border">Cancel</button>}
        </div>
      </form>

      {/* List */}
      <div className="grid gap-4 sm:grid-cols-2 mt-6">
        {items.length === 0 ? <p className="text-slate-600">No projects yet.</p> :
          items.map(p => (
            <article key={p._id} className="rounded-xl border bg-white p-4">
              <div className="flex gap-3">
                {p.screenshot && <img src={p.screenshot} alt={p.title} className="w-28 h-20 object-cover rounded-md border" />}
                <div className="flex-1">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-slate-600">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {(p.languages || []).map((t,i)=><span key={i} className="text-xs bg-slate-100 px-2 py-1 rounded">{t}</span>)}
                  </div>
                  {p.link && <a href={p.link} className="inline-block mt-2 text-indigo-600" target="_blank" rel="noreferrer">Visit →</a>}
                  <div className="mt-3 flex gap-2">
                    <button onClick={()=>handleEdit(p)} className="px-3 py-1 rounded-md border">Edit</button>
                    <button onClick={()=>handleDelete(p._id)} className="px-3 py-1 rounded-md bg-red-600 text-white">Delete</button>
                  </div>
                </div>
              </div>
            </article>
          ))
        }
      </div>
    </Page>
  );
}

function Page({ title="Projects", children }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">{title}</h2>
      {children}
    </main>
  );
}
function Field({ label, children, full }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="block text-sm text-slate-700 mb-1">{label}</span>
      {children}
    </label>
  );
}
