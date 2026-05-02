import type { ProfileContent } from "../../types";

/**
 * Metadatos de pagina y etiquetas de navegacion para el sitio en espanol.
 * Edita este archivo para cambiar titulos del navegador, descripcion SEO o textos del menu superior.
 */
export const meta: ProfileContent["meta"] = {
  title: "Diego Moreno Gallon | Ingeniero de Datos",
  description:
    "Ingeniero Electrico e Ingeniero de Datos enfocado en pipelines cloud-native, analitica y productos de datos.",
};

export const nav: ProfileContent["nav"] = {
  about: "Perfil",
  experience: "Experiencia",
  projects: "Proyectos",
  education: "Educacion",
  contact: "Contacto",
};

export const labels: ProfileContent["labels"] = {
  present: "Presente",
  stack: "Stack",
  featured: "Destacado",
  language: "Idioma",
  openLink: "Abrir enlace",
  showMore: "Ver mas",
  showLess: "Ver menos",
};

