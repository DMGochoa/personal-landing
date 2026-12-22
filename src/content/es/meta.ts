import type { ProfileContent } from "../../types";

/** Título y descripción de la página, menú y textos de la interfaz. */
export const meta: ProfileContent["meta"] = {
  title: "Diego Moreno Gallón | Ingeniero de datos",
  description:
    "CV de Diego Moreno Gallón, ingeniero de datos en Pereira, Colombia. Pipelines y plataformas de datos en Google Cloud y AWS.",
};

export const nav: ProfileContent["nav"] = {
  experience: "Experiencia",
  projects: "Proyectos",
  skills: "Habilidades",
  education: "Educación",
};

export const labels: ProfileContent["labels"] = {
  language: "Idioma",
  skipToContent: "Saltar al contenido",
  savePdf: "Guardar como PDF",
  backToCv: "Volver al CV",
  pauseMap: "Pausar el mapa",
  playMap: "Animar el mapa",
  viewProject: "Ver el proyecto",
  viewCode: "Ver código",
  viewDemo: "Ver demo",
};
