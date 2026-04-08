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
  {
    id: "vd123456",
    name: " asif anwar",
    role: " electric vehicle",
    status: "shortlisted",
    submittedAt: " january 12, 2026",
    college: "shershah engineering college",
  },
  {
    id: "Vv87386",
    name: "Raushan kumar",
    role: " electric vehicle",
    status: "shortlisted",
    submittedAt: "january 121, 2026",
  },
  {
    id: "Vv787874",
    name: "vishal kumar goutam",
    role: " fronted developer",
    status: "shortlisted",
    submittedAt: "january 12, 2026",
  },
  {
    id: "Vv464638",
    name: "ayushman verma",
    role: " electric vehicle",
    status: "shortlisted",
    submittedAt: "january 12, 2026",
  },
  {
    id: "Vv843843",
    name: " ajay prasad",
    role: " fullstack developer",
    status: "shortlisted",
    submittedAt: "january 12, 2026",
  },
  {
    id: "Vv334543",
    name: " mona kumari",
    role: " fronted developer",
    status: "shortlisted",
    submittedAt: "january 12, 2026",
  },
  {
    id: "INT-1051",
    name: "Sara Khan",
    role: "Product Strategy Intern",
    status: "shortlisted",
    submittedAt: "january 12, 2026",
  },
];

const mergeApplications = (defaultList, storedList) => {
  if (!Array.isArray(storedList)) {
    return defaultList;
  }

  const storedById = new Map();

  storedList.forEach((application) => {
    if (application?.id) {
      storedById.set(application.id, application);
    }
  });

  const defaultIds = new Set(defaultList.map((application) => application.id));

  const mergedDefaults = defaultList.map((application) => ({
    ...application,
    ...(storedById.get(application.id) ?? {}),
  }));

  const additionalStored = storedList.filter(
    (application) => application?.id && !defaultIds.has(application.id),
  );

  return [...mergedDefaults, ...additionalStored];
};

export const StudentProvider = ({ children }) => {
  const [applications, setApplications] = useState(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return defaultApplications;
    }

    try {
      return mergeApplications(defaultApplications, JSON.parse(stored));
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
