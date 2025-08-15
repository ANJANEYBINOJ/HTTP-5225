const levelColor = (level) => {
    switch ((level || "").toLowerCase()) {
      case "beginner": return "bg-emerald-50 text-emerald-700";
      case "intermediate": return "bg-amber-50 text-amber-700";
      case "expert": return "bg-indigo-50 text-indigo-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };
  
  export default function SkillPill({ s }) {
    return (
      <div className={`px-3 py-2 rounded-full text-sm border ${levelColor(s.level)}`}>
        <span className="font-medium">{s.name}</span>
        {s.level && <span className="opacity-80"> · {s.level}</span>}
      </div>
    );
  }
  