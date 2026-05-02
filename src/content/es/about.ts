import type { ProfileContent } from "../../types";

/**
 * Resumen de perfil para el sitio en espanol.
 * Usar para posicionamiento personal, parrafos cortos, imagen opcional y metricas del hero.
 */
export const about: ProfileContent["about"] = {
  eyebrow: "Perfil",
  title: "Un ingeniero de datos con mentalidad docente y disciplina de constructor.",
  description:
    "Mi trabajo conecta plataformas cloud, analitica, productos de datos para politica publica y educacion tecnica.",
  paragraphs: [
    "Me apasiona la tecnologia y me mueve la curiosidad. Combino una base en ingenieria electrica con experiencia practica en ingenieria de datos.",
    "Mi trayectoria como deportista de alto rendimiento fortalecio mi forma de trabajar en equipo: calma, paciencia, criterio y foco en objetivos comunes.",
    "Busco oportunidades que me reten a aprender, construir, ensenar y colaborar en entornos tecnicos exigentes.",
  ],
  image: {
    src: "",
    alt: "Espacio de trabajo de datos, charla tecnica o imagen de proyecto en campo",
    caption:
      "Imagen recomendada: una foto real de una charla tecnica, clase, revision de dashboard o proyecto. Guardala como /images/about-work.jpg.",
  },
  stats: [
    { value: "Cloud", label: "Flujos de datos en GCP y AWS" },
    { value: "PySpark", label: "Pipelines de datos escalables" },
    { value: "Docencia", label: "Fundamentos backend, frontend y fullstack" },
  ],
};

