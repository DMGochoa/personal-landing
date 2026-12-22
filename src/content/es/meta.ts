import type { ProfileContent } from "../../types";

/** Título y descripción de la página, menú y textos de la interfaz. */
export const meta: ProfileContent["meta"] = {
  title: "Diego Moreno Gallón | Ingeniero de datos",
  description:
    "Ingeniero de datos e ingeniero eléctrico en Pereira, Colombia. Plataformas de datos en la nube y una tesis de big data para cámaras de tráfico en ciudades inteligentes.",
};

export const nav: ProfileContent["nav"] = {
  thesis: "Tesis",
  experience: "Experiencia",
  projects: "Proyectos",
  about: "Perfil",
  education: "Educación",
  contact: "Contacto",
};

export const labels: ProfileContent["labels"] = {
  language: "Idioma",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
  skipToContent: "Saltar al contenido",
  pauseMap: "Pausar el mapa",
  playMap: "Animar el mapa",
  viewCode: "Ver código",
  viewDemo: "Ver demo",
};
