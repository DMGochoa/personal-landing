import type { ProfileContent } from "../../types";

/** Perfil personal, foto y herramientas usadas en trabajo real (ver experiencia y tesis). */
export const about: ProfileContent["about"] = {
  title: "Perfil",
  paragraphs: [
    "Vengo de la ingeniería eléctrica y llegué a los datos por curiosidad. Hoy diseño plataformas en la nube. También he investigado sobre ciudades inteligentes y fui profesor universitario durante más de tres años.",
    "Fui deportista de alto rendimiento, y de ahí viene mi forma de trabajar en equipo: calma, paciencia, criterio y foco en objetivos comunes.",
    "Busco retos que me exijan aprender, construir, enseñar y colaborar.",
  ],
  image: {
    src: "/images/technical-meeting.jpg",
    alt: "Diego en una reunión técnica con actores de un proyecto",
    caption: "Discusión de resultados con actores de un proyecto de consultoría.",
  },
  toolsTitle: "Herramientas con las que trabajo",
  tools: [
    { area: "Datos", items: "PySpark, Kafka, Delta Lake, PostgreSQL, BigQuery" },
    { area: "Google Cloud", items: "Dataproc, Cloud Composer, Workflows" },
    { area: "AWS", items: "Glue, Step Functions, S3" },
    { area: "Visión por computador", items: "YOLOv8, ByteTrack, OCR" },
    { area: "Desarrollo", items: "Python, FastAPI, SQLAlchemy, React" },
  ],
};
