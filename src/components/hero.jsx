import { Link } from "react-router-dom";

import banner from "../assets/banner.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={banner}
          alt="Students collaborating on a career project"
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.35),transparent_42%),linear-gradient(135deg,rgba(7,17,31,0.96),rgba(9,23,43,0.82))]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200">
              Career-launching internship portal
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-7xl">
              Enroll in internships that actually move your career forward.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              vidyaverse connects ambitious students with curated internships, a
              fast enrollment flow, and a clean dashboard to track every
              application in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/apply"
                className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Start Enrollment
              </Link>
              <Link
                to="/internships"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Roles
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["86+", "partner companies"],
                ["100+", "applications reviewed"],
                ["92%", "placement satisfaction"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-cyan-950/10"
                >
                  <div className="text-3xl font-bold text-white">{value}</div>
                  <div className="mt-1 text-sm text-slate-300">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-4xl bg-cyan-400/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-white/10 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl">
              <img
                src={banner}
                alt="Internship workspace"
                className="h- 112 w-full rounded- 3xl object-cover"
              />
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-950/60 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                    Next cohort
                  </p>
                  <p className="mt-2 text-lg font-semibold">July 2025 intake</p>
                </div>
                <div className="rounded-2xl bg-slate-950/60 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                    Fast track
                  </p>
                  <p className="mt-2 text-lg font-semibold">
                    Application in 5 mins
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
