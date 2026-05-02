import type { ProfileContent } from "../../types";

/**
 * Profile summary for the English site.
 * Use this for personal positioning, short bio paragraphs, optional about image, and hero stats.
 */
export const about: ProfileContent["about"] = {
  eyebrow: "Profile",
  title: "A data engineer with a teaching mindset and a builder's discipline.",
  description:
    "My work connects cloud platforms, analytics, policy-oriented data products, and technical education.",
  paragraphs: [
    "Passionate about technology and driven by curiosity, I combine an electrical engineering background with hands-on data engineering experience.",
    "My background as a high-performance athlete shaped the way I work with teams: calm, patient, thoughtful, and focused on common goals.",
    "I look for opportunities that challenge me to learn, build, teach, and collaborate in demanding technical environments.",
  ],
  image: {
    src: "/images/technical-meeting.jpg",
    alt: "Diego participating in a technical stakeholder meeting",
    caption:
      "Technical consulting work combines data, context, and stakeholder conversations.",
  },
  stats: [
    { value: "Cloud", label: "GCP and AWS data workflows" },
    { value: "PySpark", label: "Scalable data pipelines" },
    { value: "Teaching", label: "Backend, frontend, and fullstack fundamentals" },
  ],
};
