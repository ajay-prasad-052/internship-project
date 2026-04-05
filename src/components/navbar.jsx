import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/internships", label: "Internships" },
  { to: "/apply", label: "Apply" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#07111f]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg- linear-to-br from-cyan-300 to-blue-600 text-lg font-black text-slate-950 shadow-lg shadow-cyan-500/20">
            Vv
          </div>
          <div>
            <p className="text-lg font-semibold tracking-wide"> vidyaverse</p>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
              Internship enrollment
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive ? "text-cyan-300" : "text-slate-300 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <Link
          to="/apply"
          className="inline-flex items-center rounded-full border border-cyan-300/30 bg-cyan-300 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-200"
        >
          Apply Now
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
