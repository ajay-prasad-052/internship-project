const contactOptions = [
  ["Email", "support@vidyaverse.io"],
  ["Phone", "+91 98765 43210"],
  ["Address", " aurangabad bihar India"],
];

const Contact = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
            Contact
          </p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Let’s keep the enrollment experience smooth.
          </h1>
          <p className="mt-5 text-base leading-8 text-slate-300">
            Reach out if you need help with the application form, internship
            selection, or dashboard tracking.
          </p>

          <div className="mt-8 space-y-4">
            {contactOptions.map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-lg font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <form className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/10 backdrop-blur-xl sm:p-8">
          <div className="grid gap-5">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-200">Name</span>
              <input className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/50" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-200">Email</span>
              <input className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/50" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-200">
                Message
              </span>
              <textarea
                rows="6"
                className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/50"
              />
            </label>
          </div>

          <button
            type="button"
            className="mt-6 inline-flex rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
