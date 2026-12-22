import type { ProfileContent } from "../../types";

/**
 * Experiencia profesional para el sitio en español.
 * Agrega roles en orden cronológico inverso. Cada item debe explicar impacto, alcance y herramientas.
 */
export const experience: ProfileContent["experience"] = {
  title: "Experiencia",
  items: [
    {
      company: "Quind",
      role: "Ingeniero de datos",
      period: "Agosto 2024 – Presente",
      location: "Pereira, Colombia",
      highlights: [
        "Diseño y construcción de pipelines PySpark en Google Cloud y AWS usando BigQuery, Dataproc, Cloud Composer, Workflows, Glue, Step Functions y S3.",
        "Orquestación de flujos confiables desde sistemas transaccionales hacia capas analíticas bajo un marco data mesh y arquitectura medallion.",
        "Liderazgo de iniciativas de calidad de datos: perfilado de bases heterogéneas, detección y corrección masiva de inconsistencias de facturación electrónica, y un pipeline de auditoría repetible que reduce la conciliación manual.",
      ],
    },
    {
      company: "Universidad Tecnológica de Pereira",
      role: "Profesor catedrático",
      period: "Enero 2023 – Julio 2026",
      location: "Pereira, Colombia",
      highlights: [
        "Docencia y acompañamiento al desarrollo técnico en contextos de ingeniería y datos.",
      ],
    },
    {
      company: "Universidad Tecnológica de Pereira",
      role: "Consultor de ciencia de datos, descarbonización del transporte",
      period: "Febrero 2025 – Septiembre 2025",
      location: "Pereira, Colombia",
      highlights: [
        "Consultoría para la transición a flotas de bajas y cero emisiones en Colombia, en un convenio entre el PNUMA y la universidad.",
        "Liderazgo del estudio del mercado automotor: línea base, caracterización de la flota y escenarios del efecto de un estándar de eficiencia energética en precios, demanda y ventas.",
        "Comparación de la tecnología de los vehículos que entran a Colombia con la de otros mercados.",
        "Aporte al diseño del sistema de medición, reporte y verificación (MRV): requisitos de datos, protocolos de validación y trazabilidad.",
      ],
    },
    {
      company: "Universidad Tecnológica de Pereira",
      role: "Consultor analista de datos",
      period: "Agosto 2024 – Diciembre 2024",
      location: "Pereira, Colombia",
      highlights: [
        "Liderazgo del componente analítico del primer estudio en Colombia sobre estándares de eficiencia energética y etiquetado de CO₂ para motocicletas, para la UPME.",
        "Modelación de impactos socioeconómicos, mapeo de actores y coautoría de reportes técnicos y documentos de política.",
      ],
    },
    {
      company: "Centro de Innovación y Desarrollo Tecnológico",
      role: "Profesor de fundamentos fullstack",
      period: "Noviembre 2023 – Julio 2024",
      location: "Pereira, Colombia",
      highlights: [
        "Enseñanza de principios backend, frontend y fullstack en un bootcamp técnico.",
        "Contenido sobre Python, FastAPI, SQLAlchemy ORM, bases de datos relacionales, HTML, CSS, JavaScript, React y AWS.",
        "El curso terminaba con una aplicación básica construida por los estudiantes y desplegada en un servidor.",
      ],
    },
    {
      company: "Universidad Tecnológica de Pereira",
      role: "Analista de datos",
      period: "Septiembre 2022 – Noviembre 2022",
      location: "Pereira, Colombia",
      highlights: [
        "Analítica y ciencia de datos en la supervisión integral de un proyecto de prototipos de vehículos eléctricos para transporte masivo.",
      ],
    },
    {
      company: "Empresas Públicas de Medellín (EPM)",
      role: "Practicante, Unidad de Gestión de Pérdidas",
      period: "Enero 2021 – Enero 2022",
      location: "Medellín, Colombia",
      highlights: [
        "Seguimiento y análisis de equipos de medida inteligente para detección de pérdidas no técnicas.",
        "Reducción del tiempo de elaboración de balances de cerca de 20 días laborales a 30–60 minutos, habilitando más tiempo para análisis.",
        "Seguimiento de KPIs de conectividad e instalación, además de análisis exploratorio de alarmas de equipos inteligentes.",
      ],
    },
  ],
};
