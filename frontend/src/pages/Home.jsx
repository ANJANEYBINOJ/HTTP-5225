import { useTypewriter, Cursor } from "react-simple-typewriter";
import { useEffect, useState, useCallback } from "react";
import { getProjects } from "../services/api";
import { on } from "../lib/bus";

export default function Home() {
  const [roleText] = useTypewriter({
    words: ["Full-Stack Developer"],
    loop: true,
    delaySpeed: 2000,
  });

  const [fadeIn, setFadeIn] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setL] = useState(true);
  const [error, setE] = useState(null);

  const loadProjects = useCallback(async () => {
    try {
      setL(true);
      const { data } = await getProjects();
      const arr = Array.isArray(data) ? data : data?.projects || [];

      // sort by createdAt desc if available, else by _id (ObjectId contains time)
      const sorted = [...arr].sort((a, b) => {
        const ta = a.createdAt ? new Date(a.createdAt).getTime() : getIdTime(a._id);
        const tb = b.createdAt ? new Date(b.createdAt).getTime() : getIdTime(b._id);
        return tb - ta;
      });

      setProjects(sorted.slice(0, 4)); // show top 4 latest
    } catch (e) {
      setE(e);
    } finally {
      setL(false);
    }
  }, []);

  useEffect(() => {
    setFadeIn(true);
    loadProjects();
    // listen for live updates from Projects page
    const off = on("projects:changed", loadProjects);
    return () => off();
  }, [loadProjects]);

  return (
    <main className="relative overflow-hidden mx-auto max-w-6xl px-4 py-10">
      {/* Animated background circles */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-50 animate-pulse delay-2000"></div>

      {/* Hero */}
      <section className={`text-center transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Anjaney Binoj</h1>

        <p className="mt-3 text-lg md:text-xl text-indigo-600 font-semibold h-8">
          {roleText}
          <Cursor cursorStyle="|" />
        </p>

        <p className="mt-6 max-w-2xl mx-auto text-slate-600 leading-relaxed">
          I build secure, responsive web apps with React, Node/Express, and MongoDB.
          Explore selected projects and a snapshot of the skills I use every day.
        </p>

        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <a
            href="/projects"
            className="px-6 py-3 rounded-md bg-slate-900 text-white shadow-md hover:scale-105 hover:shadow-lg transform transition"
          >
            View Projects
          </a>
          <a
            href="/skills"
            className="px-6 py-3 rounded-md border border-slate-300 text-slate-800 hover:bg-slate-50 hover:scale-105 transform transition"
          >
            Skills
          </a>
        </div>
      </section>

      {/* Latest Projects */}
      <section className="mt-14">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Latest Projects</h2>
          <a href="/projects" className="text-indigo-600 hover:underline text-sm md:text-base">See all</a>
        </div>

        {loading ? (
          <p className="mt-4 text-slate-600">Loading projects…</p>
        ) : error ? (
          <p className="mt-4 text-red-600">Failed to load projects.</p>
        ) : projects.length === 0 ? (
          <p className="mt-4 text-slate-600">No projects yet. Add your first one on the Projects page.</p>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p._id || p.id} className="rounded-xl border bg-white p-4 shadow-sm hover:shadow-md transition">
                <div className="flex flex-col md:flex-row gap-4">
                  {p.screenshot && (
                    <img
                      src={p.screenshot}
                      alt={p.title}
                      className="w-full md:w-40 h-48 md:h-24 object-cover rounded-md border"
                      onError={(e) => { e.currentTarget.style.display = "none"; }}
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    {p.description && <p className="text-sm text-slate-600 mt-1 line-clamp-3">{p.description}</p>}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {(p.languages || []).slice(0, 5).map((t, i) => (
                        <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block mt-2 text-indigo-600"
                      >
                        Visit →
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

/** Extract timestamp from Mongo ObjectId if createdAt is missing */
function getIdTime(id) {
  try {
    // first 4 bytes of ObjectId are a Unix timestamp
    return id ? parseInt(id.substring(0, 8), 16) * 1000 : 0;
  } catch {
    return 0;
  }
}
