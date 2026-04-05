const Modal = ({ open, title, description, onClose }) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-[1.75rem] border border-white/10 bg-[#0b1728] p-6 shadow-2xl shadow-cyan-950/40">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">
          Enrollment update
        </p>
        <h3 className="mt-3 text-2xl font-bold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-full bg-cyan-300 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Modal;
