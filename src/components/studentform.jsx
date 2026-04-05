import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudentContext from "../context/studentcontext";
import Modal from "./modal";

const initialForm = {
  fullName: "",
  email: "",

  college: "",
  semester: "",
  role: "Frontend Design Intern",
  resume: "",
  message: "",
};

const roles = [
  "Frontend Design Intern",
  "Product Strategy Intern",
  "Marketing Operations Intern",
  "Data Analytics Intern",
  "Electric Vehicle Intern",
  "Embedded Systems Intern",
  "IoT Intern",
  "Backend Development Intern",
  "AI/ML Intern",
  "Cybersecurity Intern",
  "Full Stack Intern",
  "Content Creation Intern",
  "Operations Intern",
];

const StudentForm = () => {
  const navigate = useNavigate();
  const { submitApplication } = useContext(StudentContext);
  const [form, setForm] = useState(initialForm);
  const [showModal, setShowModal] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (submitApplication) {
      submitApplication(form);
    }

    setSubmittedName(form.fullName);
    setShowModal(true);
    setForm(initialForm);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate("/dashboard");
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/10 backdrop-blur-xl sm:p-8"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">
              Full name
            </span>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              placeholder="Your name"
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="name@example.com"
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
          </label>
          {/* <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">Phone</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="+91 98765 43210"
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
          </label> */}
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">College</span>
            <input
              name="college"
              value={form.college}
              onChange={handleChange}
              required
              placeholder="Your college name"
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">Semester</span>
            <input
              name="semester"
              value={form.semester}
              onChange={handleChange}
              required
              placeholder="e.g. 5th Semester"
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">Role</span>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-300/50"
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 grid gap-5">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">
              Resume link
            </span>
            <input
              name="resume"
              value={form.resume}
              onChange={handleChange}
              required
              placeholder="https://..."
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-200">
              Why this internship?
            </span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Tell us what you want to learn and build."
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50"
            />
          </label>
        </div>

        <button
          type="submit"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
        >
          Submit Application
        </button>
      </form>

      <Modal
        open={showModal}
        title={`Thanks, ${submittedName || "student"}!`}
        description="Your internship application has been received. We have saved it to your dashboard so you can track the next step."
        onClose={closeModal}
      />
    </>
  );
};

export default StudentForm;
