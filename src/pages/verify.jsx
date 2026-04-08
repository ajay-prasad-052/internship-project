import { useContext } from "react";
import { useParams } from "react-router-dom";

import StudentContext from "../context/studentcontext";

const VerifyPage = () => {
  const { id } = useParams();
  const { applications } = useContext(StudentContext);

  const student = applications.find((app) => app.id === id);

  if (!student) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-4 text-center">
        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 px-6 py-10 text-slate-200 shadow-2xl shadow-cyan-950/10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
            Verification
          </p>
          <h1 className="mt-4 text-3xl font-bold text-white">Student not found</h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            We could not find an application for ID{" "}
            <span className="font-semibold text-white">{id}</span>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center px-4 py-10">
      <div className="w-full rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/10 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
          Student verification
        </p>
        <h1 className="mt-4 text-3xl font-bold text-white">
          Application confirmed
        </h1>
        <p className="mt-2 text-sm leading-7 text-slate-300">
          This page shows the submitted details for the selected applicant.
        </p>

        <div className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-slate-950/40 p-6 text-slate-200 sm:grid-cols-2">
          <p>
            <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
              ID
            </span>
            {student.id}
          </p>
          <p>
            <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
              Name
            </span>
            {student.fullName || student.name}
          </p>
          <p>
            <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
              Role
            </span>
            {student.role}
          </p>
          <p>
            <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
              Status
            </span>
            {student.status}
          </p>
          <p>
            <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
              College
            </span>
            {student.college || "Not provided"}
          </p>
          <p>
            <span className="block text-xs uppercase tracking-[0.3em] text-slate-500">
              Submitted
            </span>
            {student.submittedAt}
          </p>
        </div>

        <div className="mt-6 inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-200">
          Verified
        </div>
      </div>
    </div>
  );
};

export default VerifyPage;
