import type { ProfileContent } from "../../types";

/**
 * Proyectos destacados para el sitio en espanol.
 * Mantener esta seccion curada. Agrega cards con resultado, stack, enlaces e imagen opcional desde /public/images.
 */
export const projects: ProfileContent["projects"] = {
  eyebrow: "Portafolio",
  title: "Proyectos seleccionados, preparados para crecer con entradas curadas.",
  description:
    "La primera version mantiene los proyectos de forma manual e intencional para mostrar solo trabajo solido.",
  emptyState: "Agrega tu primer proyecto destacado en src/content/es/projects.ts.",
  items: [
    {
      title: "Caso de estudio de pipeline de datos",
      description:
        "Una entrada lista para un proyecto de ingenieria de datos cloud. Reemplazala con el resultado del pipeline, fuentes, orquestacion e impacto medible.",
      stack: ["Python", "React", "Cloud", "Data Engineering"],
      image: {
        src: "",
        alt: "Captura del proyecto o vista previa de arquitectura",
        caption:
          "Imagen recomendada: captura limpia, recorte de dashboard, diagrama de arquitectura o pantalla demo. Guardala como /images/project-name.jpg.",
      },
      highlights: [
        "Agrega el problema resuelto, fuentes de datos, arquitectura e impacto medible.",
        "Incluye enlaces a GitHub y demo cuando esten listos para compartir.",
      ],
      githubUrl: "https://github.com/DMGochoa",
      status: "Listo para completar",
    },
    {
      title: "Caso de estudio de dashboard analitico",
      description:
        "Una entrada lista para un dashboard o producto de soporte a decisiones. Usala para Tableau, BI, MRV, analisis de politica o analitica operacional.",
      stack: ["Tableau", "SQL", "Analytics", "Storytelling"],
      image: {
        src: "",
        alt: "Captura de dashboard analitico",
        caption:
          "Imagen recomendada: recorte de dashboard sin valores sensibles. Guardala como /images/analytics-dashboard.jpg.",
      },
      highlights: [
        "Describe la decision que soporta el dashboard y la audiencia que lo usa.",
        "Agrega metricas principales, proceso de actualizacion e impacto visible de negocio o politica.",
      ],
      githubUrl: "https://github.com/DMGochoa",
      status: "Listo para completar",
    },
    {
      title: "Caso de estudio de app fullstack educativa",
      description:
        "Una entrada lista para una app educativa, API o prototipo fullstack asociado a docencia o bootcamp.",
      stack: ["FastAPI", "React", "SQLAlchemy", "AWS"],
      image: {
        src: "",
        alt: "Vista previa de aplicacion fullstack",
        caption:
          "Imagen recomendada: pantalla de app, documentacion API o diagrama de despliegue. Guardala como /images/fullstack-app.jpg.",
      },
      highlights: [
        "Muestra el objetivo de aprendizaje, alcance de la aplicacion y que podian construir estudiantes o usuarios.",
        "Incluye repositorio y despliegue cuando el proyecto este listo para mostrarse publicamente.",
      ],
      githubUrl: "https://github.com/DMGochoa",
      status: "Listo para completar",
    },
  ],
};

