import type { ProfileContent } from "../../types";

/**
 * Proyectos destacados para el sitio en espanol.
 * Mantener esta seccion curada. Reemplaza el placeholder cuando exista un caso de estudio listo para publico.
 */
export const projects: ProfileContent["projects"] = {
  eyebrow: "Portafolio",
  title: "Los proyectos se agregaran como casos de estudio curados.",
  description:
    "Esta seccion queda preparada para trabajo seleccionado, pero por ahora se mantiene como placeholder hasta documentar el primer proyecto listo para publico.",
  emptyState: "Agrega tu primer proyecto destacado en src/content/es/projects.ts.",
  items: [
    {
      title: "Muestra de proyectos proximamente",
      description:
        "Este placeholder mantiene lista la estructura del portafolio para un caso de estudio fuerte con contexto, arquitectura, stack, impacto y enlaces.",
      stack: ["Ingenieria de Datos", "Analitica", "Cloud", "Fullstack"],
      highlights: [
        "Usa esta area para proyectos seleccionados, no como lista completa de repositorios.",
        "Agrega capturas, enlaces de GitHub, demos e impacto medible cuando el proyecto este listo.",
      ],
      githubUrl: "https://github.com/DMGochoa",
      status: "Placeholder",
    },
  ],
};

