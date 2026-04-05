import { createContext, useEffect, useMemo, useState } from "react";

const StudentContext = createContext(null);

const STORAGE_KEY = " vidyaverse-applications";

const defaultApplications = [
  {
    id: "INT-1042",
    name: "Aarav Mehta",
    role: "Frontend Design Intern",
    status: "Shortlisted",
    submittedAt: "March 28, 2026",
  },
  {
    id: "INT-1043",
    name: "Sara Khan",
    role: "Product Strategy Intern",
    status: "shortlisted",
    submittedAt: "April 1, 2026",
  },
];

export const StudentProvider = ({ children }) => {
  const [applications, setApplications] = useState(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return defaultApplications;
    }

    try {
      return JSON.parse(stored);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
      return defaultApplications;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }, [applications]);

  const submitApplication = (application) => {
    const id = `INT-${Math.floor(Math.random() * 9000) + 1000}`;
    const submittedAt = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    setApplications((current) => [
      {
        id,
        submittedAt,
        status: "Received",
        ...application,
      },
      ...current,
    ]);

    return id;
  };

  const value = useMemo(
    () => ({
      applications,
      submitApplication,
      stats: {
        openRoles: 12,
        studentsPlaced: "100+",
        partners: 86,
      },
    }),
    [applications],
  );

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  );
};

export default StudentContext;
