import { Link } from "react-router-dom";

const InternshipCard = ({ internship }) => {
  return (
    <article className="group h-full rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-xl shadow-cyan-950/10 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">
            {internship.track}
          </p>
          <h3 className="mt-3 text-2xl font-bold text-white">
            {internship.title}
          </h3>
        </div>
        <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">
          {internship.mode}
        </span>
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-300">{internship.desc}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {internship.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-xs text-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Deadline
          </p>
          <p className="mt-1 font-semibold text-white">{internship.deadline}</p>
        </div>
        <Link
          to="/apply"
          className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
        >
          Apply
        </Link>
      </div>
    </article>
  );
};

export default InternshipCard;
