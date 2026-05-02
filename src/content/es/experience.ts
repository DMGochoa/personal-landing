import type { ProfileContent } from "../../types";

/**
 * Experiencia profesional para el sitio en espanol.
 * Agrega roles en orden cronologico inverso. Cada item debe explicar impacto, alcance y herramientas.
 */
export const experience: ProfileContent["experience"] = {
  eyebrow: "Trayectoria profesional",
  title: "Experiencia en ingenieria de datos, analitica, consultoria y educacion.",
  description:
    "Roles seleccionados del perfil de LinkedIn, estructurados para actualizarse facilmente.",
  items: [
    {
      company: "Quind",
      role: "Ingeniero de Datos",
      period: "Agosto 2024 - Presente",
      highlights: [
        "Diseno y construccion de pipelines PySpark en Google Cloud y AWS usando BigQuery, Dataproc, Cloud Composer, Workflows, Glue, Step Functions y S3.",
        "Orquestacion de flujos confiables desde sistemas transaccionales hacia capas analiticas bajo un marco data mesh y arquitectura medallion.",
        "Liderazgo de iniciativas de calidad de datos para perfilar bases heterogeneas, detectar inconsistencias de facturacion electronica y automatizar remediaciones masivas.",
      ],
    },
    {
      company: "Universidad Tecnologica de Pereira",
      role: "Profesor Catedratico y Consultor de Ciencia de Datos",
      period: "Enero 2023 - Presente",
      location: "Pereira, Colombia",
      highlights: [
        "Docencia y acompanamiento al desarrollo tecnico en contextos de ingenieria y datos.",
        "Contribucion a proyectos de descarbonizacion del transporte y sistemas MRV para la transicion a flotas de bajas y cero emisiones en Colombia.",
        "Liderazgo en analitica de mercado, benchmarking tecnologico y analisis de escenarios para discusiones de politica de eficiencia vehicular.",
      ],
    },
    {
      company: "Universidad Tecnologica de Pereira",
      role: "Consultor Analista de Datos",
      period: "Agosto 2024 - Diciembre 2024",
      location: "Pereira, Colombia",
      highlights: [
        "Liderazgo del componente analitico del primer estudio en Colombia sobre estandares de eficiencia energetica y etiquetado de CO2 para motocicletas.",
        "Modelacion de impactos socioeconomicos, mapeo de actores y coautoria de reportes tecnicos y documentos de politica.",
      ],
    },
    {
      company: "Centro de Innovacion y Desarrollo Tecnologico",
      role: "Profesor de Fundamentos Fullstack",
      period: "Noviembre 2023 - Julio 2024",
      location: "Pereira, Colombia",
      highlights: [
        "Ensenanza de principios backend, frontend y fullstack en un bootcamp tecnico.",
        "Contenido sobre Python, FastAPI, SQLAlchemy ORM, bases de datos relacionales, HTML, CSS, JavaScript, React y AWS.",
      ],
    },
    {
      company: "Empresas Publicas de Medellin - EPM",
      role: "Practicante Unidad Gestion Perdidas",
      period: "Enero 2021 - Enero 2022",
      location: "Medellin, Colombia",
      highlights: [
        "Seguimiento y analisis de equipos de medida inteligente para deteccion de perdidas no tecnicas.",
        "Reduccion del tiempo de elaboracion de balances de cerca de 20 dias laborales a 30-60 minutos, habilitando mas tiempo para analisis.",
        "Seguimiento de KPIs de conectividad e instalacion, ademas de analisis exploratorio de alarmas de equipos inteligentes.",
      ],
    },
  ],
};

