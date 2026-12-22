import type { ProfileContent } from "../../types";

/** Personal profile, photo, and tools used in real work (see experience and thesis). */
export const about: ProfileContent["about"] = {
  title: "Profile",
  paragraphs: [
    "I come from electrical engineering and reached data out of curiosity. Today I design cloud platforms. I have also researched smart cities and spent more than three years as a university lecturer.",
    "I was a high-performance athlete, and that shaped how I work with a team: calm, patient, thoughtful, and focused on common goals.",
    "I look for challenges that push me to learn, build, teach, and collaborate.",
  ],
  image: {
    src: "/images/technical-meeting.jpg",
    alt: "Diego in a technical meeting with project stakeholders",
    caption: "Discussing results with the stakeholders of a consulting project.",
  },
  toolsTitle: "Tools I work with",
  tools: [
    { area: "Data", items: "PySpark, Kafka, Delta Lake, PostgreSQL, BigQuery" },
    { area: "Google Cloud", items: "Dataproc, Cloud Composer, Workflows" },
    { area: "AWS", items: "Glue, Step Functions, S3" },
    { area: "Computer vision", items: "YOLOv8, ByteTrack, OCR" },
    { area: "Development", items: "Python, FastAPI, SQLAlchemy, React" },
  ],
};
