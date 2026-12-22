import type { ProfileContent } from "../../types";

/** Herramientas usadas en trabajo real (ver experiencia y tesis). */
export const skills: ProfileContent["skills"] = {
  title: "Habilidades",
  groups: [
    { area: "Datos", items: "PySpark, Kafka, Delta Lake, PostgreSQL, BigQuery" },
    { area: "Google Cloud", items: "Dataproc, Cloud Composer, Workflows" },
    { area: "AWS", items: "Glue, Step Functions, S3" },
    { area: "Arquitectura", items: "Data mesh, Medallion, Calidad de datos" },
    { area: "Visión por computador", items: "YOLOv8, ByteTrack, OCR" },
    { area: "Desarrollo", items: "Python, SQL, FastAPI, SQLAlchemy, React" },
  ],
};
