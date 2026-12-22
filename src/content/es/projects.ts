import type { ProfileContent } from "../../types";

/** Proyectos seleccionados. `pageUrl` enlaza a una página propia dentro del sitio. */
export const projects: ProfileContent["projects"] = {
  title: "Proyectos",
  items: [
    {
      title: "Big data para cámaras de tráfico en ciudades inteligentes",
      context: "Tesis de maestría, sustentada con calificación sobresaliente",
      description:
        "Metodología para diseñar la infraestructura que recibe el video de las cámaras de una ciudad, lee las placas y responde consultas de tráfico, probada con un prototipo local.",
      highlights: [
        "De la cámara a la consulta en unos 3 segundos, sin perder ni duplicar eventos.",
        "Comparación de PostgreSQL y Spark hasta 15 millones de detecciones simuladas en Pereira.",
        "Artículo sometido a la revista Smart Cities (MDPI).",
      ],
      stack: ["Kafka", "Spark", "Delta Lake", "PostgreSQL", "YOLOv8", "OCR"],
      image: {
        src: "/images/project-smart-city-cameras.webp",
        alt: "Mapa vial de Pereira con las cámaras simuladas que detectan vehículos",
      },
      pageUrl: "/projects/smart-city-cameras",
    },
  ],
};
