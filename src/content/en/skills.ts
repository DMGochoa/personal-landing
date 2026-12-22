import type { ProfileContent } from "../../types";

/** Tools used in real work (see experience and thesis). */
export const skills: ProfileContent["skills"] = {
  title: "Skills",
  groups: [
    { area: "Data", items: "PySpark, Kafka, Delta Lake, PostgreSQL, BigQuery" },
    { area: "Google Cloud", items: "Dataproc, Cloud Composer, Workflows" },
    { area: "AWS", items: "Glue, Step Functions, S3" },
    { area: "Architecture", items: "Data mesh, Medallion, Data quality" },
    { area: "Computer vision", items: "YOLOv8, ByteTrack, OCR" },
    { area: "Development", items: "Python, SQL, FastAPI, SQLAlchemy, React" },
  ],
};
