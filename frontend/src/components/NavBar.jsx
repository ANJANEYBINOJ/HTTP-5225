import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const link =
    ({ isActive }) =>
      `block px-3 py-2 rounded-md text-sm font-medium ${
        isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
      }`;

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-50">
      <nav className="mx-auto max-w-screen-lg px-4 h-14 flex items-center justify-between">
        <button
          className="text-lg font-semibold text-slate-900"
          onClick={() => setOpen(false)}
        >
          Portfolio
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex gap-2">
          <NavLink to="/" className={link} end>Home</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/skills" className={link}>Skills</NavLink>
          <NavLink to="/contact" className={link}>Contact</NavLink>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
          aria-label="Open menu"
          onClick={() => setOpen(v => !v)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-screen-lg px-4 py-2 flex flex-col">
            <NavLink to="/" className={link} end onClick={()=>setOpen(false)}>Home</NavLink>
            <NavLink to="/projects" className={link} onClick={()=>setOpen(false)}>Projects</NavLink>
            <NavLink to="/skills" className={link} onClick={()=>setOpen(false)}>Skills</NavLink>
            <NavLink to="/contact" className={link} onClick={()=>setOpen(false)}>Contact</NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
