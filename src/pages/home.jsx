import { Link } from "react-router-dom";

import Hero from "../components/hero";
import InternshipCard from "../components/internshipcard";

const internships = [
  {
    title: "Frontend Design Intern",
    track: "Product Studio",
    mode: "Remote",
    desc: "Build landing pages, polished interfaces, and responsive student journeys with the design team.",
    skills: ["React", "Tailwind", "UI systems"],
    deadline: "April 18, 2026",
  },
  {
    title: "Product Strategy Intern",
    track: "Growth Lab",
    mode: "Hybrid",
    desc: "Research opportunities, shape onboarding flows, and help the team improve the enrollment experience.",
    skills: ["Analytics", "Research", "Roadmaps"],
    deadline: "April 20, 2026",
  },
  {
    title: "Electric Vehicle (EV) Intern",
    track: "Core Engineering",
    mode: "Hybrid",
    desc: "Work on EV fundamentals including battery systems, motor control, and charging infrastructure.",
    skills: ["EV Technology", "Battery", "Motor Control"],
    deadline: "April 25, 2026",
  },
  {
    title: "Embedded Systems Intern",
    track: "Hardware Team",
    mode: "Remote",
    desc: "Build and program microcontroller-based systems using Arduino and IoT devices.",
    skills: ["C Programming", "Microcontrollers", "IoT"],
    deadline: "April 28, 2026",
  },
  {
    title: "Frontend Developer Intern",
    track: "Development Team",
    mode: "Remote",
    desc: "Design responsive UI using React and Tailwind CSS for real-world applications.",
    skills: ["React", "JavaScript", "Tailwind"],
    deadline: "April 26, 2026",
  },
  {
    title: "Backend Developer Intern",
    track: "Development Team",
    mode: "Remote",
    desc: "Develop APIs and manage databases using Node.js and MongoDB.",
    skills: ["Node.js", "MongoDB", "API"],
    deadline: "April 26, 2026",
  },
  {
    title: "AI/ML Intern",
    track: "Data Science",
    mode: "Remote",
    desc: "Work on machine learning models, data analysis, and AI-based solutions.",
    skills: ["Python", "Machine Learning", "Data Analysis"],
    deadline: "April 30, 2026",
  },
  {
    title: "IoT Intern",
    track: "Innovation Lab",
    mode: "Hybrid",
    desc: "Develop smart systems using sensors, cloud integration, and real-time monitoring.",
    skills: ["IoT", "Sensors", "Cloud"],
    deadline: "April 29, 2026",
  },
  {
    title: "Cybersecurity Intern",
    track: "Security Team",
    mode: "Remote",
    desc: "Learn ethical hacking, vulnerability testing, and system security practices.",
    skills: ["Networking", "Ethical Hacking", "Security"],
    deadline: "May 2, 2026",
  },
  {
    title: "Data Analyst Intern",
    track: "Analytics Team",
    mode: "Remote",
    desc: "Analyze datasets and create dashboards for business insights.",
    skills: ["Excel", "SQL", "Power BI"],
    deadline: "April 27, 2026",
  },
  {
    title: "Content Creation Intern",
    track: "Media Team",
    mode: "Remote",
    desc: "Create educational and promotional content for social media platforms.",
    skills: ["Writing", "Editing", "Creativity"],
    deadline: "April 24, 2026",
  },
  {
    title: "Marketing Operations Intern",
    track: "Campaign Team",
    mode: "Remote",
    desc: "Support social content, campaign tracking, and student outreach for the next cohort.",
    skills: ["Content", "Operations", "Brand"],
    deadline: "April 23, 2026",
  },
];

const Home = () => {
  return (
    <div className="space-y-24 pb-20">
      <Hero />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
              Why InternHub
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Everything a student needs to apply with confidence.
            </h2>
          </div>
          <p className="text-base leading-8 text-slate-300">
            The experience is designed to feel simple and credible: clear
            internship details, a frictionless form, and a dashboard that keeps
            every submission organized. No clutter, no confusion.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            [
              "Curated roles",
              "Only internships with strong learning value and real mentorship.",
            ],
            [
              "Fast apply flow",
              "A short form gets students enrolled in minutes, not hours.",
            ],
            [
              "Live tracking",
              "Dashboard cards help students see what was submitted and when.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-xl shadow-cyan-950/10"
            >
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
              Featured roles
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Pick a track that matches your strengths.
            </h2>
          </div>
          <Link
            to="/internships"
            className="text-sm font-semibold text-cyan-200"
          >
            View all internships
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {internships.map((internship) => (
            <InternshipCard key={internship.title} internship={internship} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded- 4xl border border-white/10 bg-linear-to-br from-cyan-300/10 to-blue-500/10 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
              Enrollment flow
            </p>
            <div className="mt-6 space-y-4 text-slate-200">
              {[
                "Choose an internship track",
                "Fill in your profile and resume link",
                "Submit and monitor status on the dashboard",
              ].map((step, index) => (
                <div key={step} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-300 text-sm font-bold text-slate-950">
                    0{index + 1}
                  </div>
                  <p className="pt-2 text-sm leading-7">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-4xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-cyan-950/10">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
              Success stories
            </p>
            <div className="mt-6 space-y-5">
              <blockquote className="rounded-3xl border border-white/10 bg-slate-950/40 p-5 text-sm leading-7 text-slate-300">
                "I applied on Monday and had a dashboard confirmation in less
                than five minutes. The layout made it easy to trust the
                process."
              </blockquote>
              <blockquote className="rounded-3xl border border-white/10 bg-slate-950/40 p-5 text-sm leading-7 text-slate-300">
                "The internship cards were clear, the form was simple, and the
                overall site felt like a real student portal."
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
