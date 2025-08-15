export default function ProjectCard({ p }) {
    return (
      <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition">
        <div className="flex flex-col md:flex-row md:items-start gap-4">
          {p.screenshot && (
            <img
              src={p.screenshot}
              alt={p.title}
              className="w-full md:w-40 h-40 md:h-24 object-cover rounded-md border"
              onError={(e)=>{ e.currentTarget.style.display="none"; }}
            />
          )}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
            <p className="text-sm text-slate-600 mt-1">{p.description}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {(p.languages || p.tech || []).map((t, i) => (
                <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">{t}</span>
              ))}
            </div>
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer" className="inline-block mt-3 text-sm font-medium text-indigo-600 hover:underline">
                Visit Project →
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }
  