import StudentForm from "../components/studentform";

const Apply = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
            Application form
          </p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Apply in minutes with a clean, guided form.
          </h1>
          <p className="mt-5 text-base leading-8 text-slate-300">
            We keep the enrollment process focused and lightweight so students
            can submit their details without confusion. Once submitted, the
            application lands in the dashboard automatically.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Fill in personal and academic details",
              "Share your resume link and interest statement",
              "Get confirmation and dashboard access instantly",
            ].map((item) => (
              <div key={item} className="flex gap-3 text-sm text-slate-300">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>

        <StudentForm />
      </div>
    </section>
  );
};

export default Apply;
