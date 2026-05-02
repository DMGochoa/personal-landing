import type { ProfileContent } from "../../types";

/**
 * Educacion y certificaciones para el sitio en espanol.
 * Agrega primero estudios formales y luego nombres cortos de certificaciones.
 */
export const education: ProfileContent["education"] = {
  eyebrow: "Educacion y credenciales",
  title: "Formacion en ingenieria y aprendizaje continuo en datos y cloud.",
  items: [
    {
      institution: "Universidad Tecnologica de Pereira",
      degree: "Maestria en Ingenieria Electrica",
      period: "Agosto 2022 - Marzo 2025",
    },
    {
      institution: "Jala University",
      degree: "QA Automation Engineer",
      period: "Enero 2023 - Mayo 2023",
    },
    {
      institution: "Universidad Tecnologica de Pereira",
      degree: "Ingenieria Electrica",
      period: "Julio 2016 - Julio 2022",
    },
  ],
  certificationsTitle: "Certificaciones",
  certifications: [
    { name: "Professional Data Engineer Certification" },
    { name: "Python Data Structures" },
    { name: "Curso de Analisis de Negocios para Ciencia de Datos" },
    { name: "Curso de Introduccion a la Terminal y Linea de Comandos" },
    { name: "Curso de Tableau: Visualizacion de Datos y Storytelling para Negocios" },
  ],
};

