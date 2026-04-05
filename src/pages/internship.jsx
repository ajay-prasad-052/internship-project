import { Link } from "react-router-dom";

import InternshipCard from "../components/internshipcard";

const internships = [
  {
    title: "Frontend Design Intern",
    track: "Product Studio",
    mode: "Remote",
    desc: "Craft polished UI screens, responsive components, and landing experiences for student products.",
    skills: ["React", "Tailwind", "Accessibility"],
    deadline: "April 18, 2026",
  },
  {
    title: "Product Strategy Intern",
    track: "Growth Lab",
    mode: "Hybrid",
    desc: "Work on user research, opportunity mapping, and application funnel improvements.",
    skills: ["Research", "Analytics", "Presentation"],
    deadline: "April 20, 2026",
  },
  {
    title: "Marketing Operations Intern",
    track: "Campaign Team",
    mode: "Remote",
    desc: "Support social campaigns, email outreach, and content performance tracking.",
    skills: ["Copywriting", "CMS", "Reporting"],
    deadline: "April 23, 2026",
  },
  {
    title: "Data Analytics Intern",
    track: "Insights Desk",
    mode: "Hybrid",
    desc: "Analyze application trends and help teams make better decisions with crisp dashboards.",
    skills: ["SQL", "Charts", "Spreadsheets"],
    deadline: "April 26, 2026",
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
];

const Internship = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
          Internship catalog
        </p>
        <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
          Explore internships built for learning, not just listing.
        </h1>
        <p className="mt-5 text-base leading-8 text-slate-300">
          Each role below includes the track, work mode, key skills, and
          deadline so students can quickly compare and apply with confidence.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {internships.map((internship) => (
          <InternshipCard key={internship.title} internship={internship} />
        ))}
      </div>

      <div className="mt-12 rounded-4xl border border-white/10 bg-white/5 p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
              Ready to enroll?
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white">
              Submit your application and track it from the dashboard.
            </h2>
          </div>
          <Link
            to="/apply"
            className="inline-flex w-fit rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            Open application form
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Internship;
