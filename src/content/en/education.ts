import type { ProfileContent } from "../../types";

/** Formal studies in reverse chronological order, then certifications and courses. */
export const education: ProfileContent["education"] = {
  title: "Education",
  items: [
    {
      institution: "Universidad Tecnológica de Pereira",
      degree: "Master's in Electrical Engineering",
      period: "August 2022 – February 2027",
      note: "Outstanding thesis. Graduation on February 25, 2027.",
    },
    {
      institution: "Jala University",
      degree: "QA Automation Engineer",
      period: "January 2023 – May 2023",
    },
    {
      institution: "Universidad Tecnológica de Pereira",
      degree: "Electrical Engineering",
      period: "July 2016 – July 2022",
    },
  ],
  certificationsTitle: "Certifications and courses",
  certifications: [
    "Professional Data Engineer, Google Cloud",
    "Python Data Structures",
    "Business Analytics for Data Science",
    "Terminal and Command Line Introduction",
    "Tableau: Data Visualization and Storytelling for Business",
  ],
};
