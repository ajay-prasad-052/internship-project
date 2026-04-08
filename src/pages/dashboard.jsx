import { useContext } from "react";
import { Link } from "react-router-dom";

import StudentContext from "../context/studentcontext";

const Dashboard = () => {
  const { applications, stats } = useContext(StudentContext);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
          Student dashboard
        </p>
        <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
          Keep every application visible in one place.
        </h1>
        <p className="mt-5 text-base leading-8 text-slate-300">
          This dashboard shows recent submissions, review status, and quick
          stats so students always know what happened after clicking submit.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {[
          ["Open roles", stats.openRoles],
          ["Students placed", stats.studentsPlaced],
          ["Partner companies", stats.partners],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              {label}
            </p>
            <p className="mt-3 text-3xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6">
        {applications.map((application) => (
          <article
            key={application.id}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-xl shadow-cyan-950/10"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">
                  {application.id}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  {application.fullName || application.name}
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  {application.role} |{" "}
                  {application.college || "Student applicant"}
                </p>
              </div>
              <span className="inline-flex w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
                {application.status}
              </span>
            </div>

            <div className="mt-5 grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
              <p>
                <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
                  Email
                </span>
                {application.email}
              </p>
              <p>
                <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
                  Phone
                </span>
                {application.phone}
              </p>
              <p>
                <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
                  Submitted
                </span>
                {application.submittedAt}
              </p>
              <Link to={`/verify/${application.id}`}>
                <button className="bg-blue-500 text-white px-4 py-2 rounded mt-2">
                  Verify Student
                </button>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Dashboard;
