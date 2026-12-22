import type { ProfileContent } from "../../types";

/** CV header. Email and profile URLs live in src/components/Resume.tsx. */
export const hero: ProfileContent["hero"] = {
  name: "Diego Moreno Gallón",
  role: "Data engineer and electrical engineer",
  location: "Pereira, Colombia",
  summary: [
    "I design and build data platforms and pipelines on Google Cloud and AWS, with a focus on data people can trust. I have brought analytics to clean transport projects, researched smart cities for my master's, and spent more than three years as a university lecturer.",
    "I was a high-performance athlete, and that shaped how I work with a team: calm, thoughtful, and focused on common goals.",
  ],
  availability: "Open to data engineering opportunities and technical collaborations.",
};
