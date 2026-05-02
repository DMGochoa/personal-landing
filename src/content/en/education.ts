import type { ProfileContent } from "../../types";

/**
 * Education and certifications for the English site.
 * Add formal degrees first, then short certification names. Keep each entry concise.
 */
export const education: ProfileContent["education"] = {
  eyebrow: "Education and credentials",
  title: "Formal engineering training with continuous data and cloud learning.",
  items: [
    {
      institution: "Universidad Tecnologica de Pereira",
      degree: "Master's degree, Electrical Engineering",
      period: "August 2022 - March 2025",
    },
    {
      institution: "Jala University",
      degree: "QA Automation Engineer",
      period: "January 2023 - May 2023",
    },
    {
      institution: "Universidad Tecnologica de Pereira",
      degree: "Electrical Engineering",
      period: "July 2016 - July 2022",
    },
  ],
  certificationsTitle: "Certifications",
  certifications: [
    { name: "Professional Data Engineer Certification" },
    { name: "Python Data Structures" },
    { name: "Business Analytics for Data Science" },
    { name: "Terminal and Command Line Introduction" },
    { name: "Tableau: Data Visualization and Storytelling for Business" },
  ],
};

