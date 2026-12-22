import type { ProfileContent } from "../../types";

/** Encabezado del CV. Email y perfiles están en src/components/Resume.tsx. */
export const hero: ProfileContent["hero"] = {
  name: "Diego Moreno Gallón",
  role: "Ingeniero de datos e ingeniero eléctrico",
  location: "Pereira, Colombia",
  summary: [
    "Diseño y construyo plataformas y pipelines de datos en Google Cloud y AWS, con foco en que la información sea confiable. He llevado la analítica a proyectos de transporte limpio, investigué sobre ciudades inteligentes en mi maestría y fui profesor universitario durante más de tres años.",
    "Fui deportista de alto rendimiento, y de ahí viene mi forma de trabajar en equipo: calma, criterio y foco en objetivos comunes.",
  ],
  availability: "Abierto a oportunidades en ingeniería de datos y colaboraciones técnicas.",
};
