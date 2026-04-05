import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#06101c]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="text-xl font-bold text-white">vidyaverse</div>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-400">
            A modern internship enrollment site for students who want a clean
            way to discover roles, apply quickly, and track progress.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
            Quick Links
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
            <Link to="/internships" className="hover:text-white">
              Internship listings
            </Link>
            <Link to="/apply" className="hover:text-white">
              Application form
            </Link>
            <Link to="/dashboard" className="hover:text-white">
              Student dashboard
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
            Contact
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            support@internhub.io
            <br></br> Aurangabad bihar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
