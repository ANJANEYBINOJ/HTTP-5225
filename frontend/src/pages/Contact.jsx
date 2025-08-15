import { useState } from "react";
import { submitContact } from "../services/api";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(null);
  const [err, setErr] = useState(null);

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setOk(null);
    setErr(null);
    try {
      await submitContact(form);
      setOk("Thanks! Your message has been sent.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setErr("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact</h2>
      <div className="grid sm:grid-cols-2 gap-8">
        <form
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          onSubmit={onSubmit}
        >
          <label className="block text-sm text-slate-700">Your Name</label>
          <input
            className="w-full mt-1 rounded-md border p-2"
            type="text"
            value={form.name}
            onChange={onChange("name")}
            placeholder="Optional"
          />

          <label className="block text-sm text-slate-700 mt-4">Your Email</label>
          <input
            className="w-full mt-1 rounded-md border p-2"
            type="email"
            value={form.email}
            onChange={onChange("email")}
            required
          />

          <label className="block text-sm text-slate-700 mt-4">Message</label>
          <textarea
            className="w-full mt-1 rounded-md border p-2 min-h-[120px]"
            value={form.message}
            onChange={onChange("message")}
            required
          />

          <button
            className="mt-4 px-4 py-2 rounded-md bg-slate-900 text-white disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Sending…" : "Send"}
          </button>

          {ok && <p className="mt-3 text-emerald-700 text-sm">{ok}</p>}
          {err && <p className="mt-3 text-red-600 text-sm">{err}</p>}
        </form>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-slate-700">
            Email:{" "}
            <a className="text-indigo-600" href="mailto:alisha@example.com">
            anjaneybinoj20@gmail.com
            </a>
          </p>
          {/* <p className="text-slate-700 mt-2">NYC, USA</p> */}
          <p className="text-slate-700 mt-2">
            LinkedIn:{" "}
            <a
              className="text-indigo-600"
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              https://www.linkedin.com/in/anjaney-athikavil-binoj-76b2802a3/
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
