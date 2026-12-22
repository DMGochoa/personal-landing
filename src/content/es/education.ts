import type { ProfileContent } from "../../types";

/** Estudios formales en orden cronológico inverso, seguidos de certificaciones y cursos. */
export const education: ProfileContent["education"] = {
  title: "Educación",
  items: [
    {
      institution: "Universidad Tecnológica de Pereira",
      degree: "Maestría en Ingeniería Eléctrica",
      period: "Agosto 2022 – Febrero 2027",
      note: "Tesis sobresaliente. Grado el 25 de febrero de 2027.",
    },
    {
      institution: "Jala University",
      degree: "QA Automation Engineer",
      period: "Enero 2023 – Mayo 2023",
    },
    {
      institution: "Universidad Tecnológica de Pereira",
      degree: "Ingeniería Eléctrica",
      period: "Julio 2016 – Julio 2022",
    },
  ],
  certificationsTitle: "Certificaciones y cursos",
  certifications: [
    "Professional Data Engineer, Google Cloud",
    "Python Data Structures",
    "Análisis de Negocios para Ciencia de Datos",
    "Introducción a la Terminal y Línea de Comandos",
    "Tableau: Visualización de Datos y Storytelling para Negocios",
  ],
};
