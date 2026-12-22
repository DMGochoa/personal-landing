import type { ProfileContent } from "../../types";

/**
 * Professional experience for the English site.
 * Add roles in reverse chronological order. Each item should describe outcomes, scope, and tools.
 */
export const experience: ProfileContent["experience"] = {
  title: "Experience",
  items: [
    {
      company: "Quind",
      role: "Data engineer",
      period: "August 2024 – Present",
      location: "Pereira, Colombia",
      highlights: [
        "Design and build PySpark pipelines on Google Cloud and AWS across BigQuery, Dataproc, Cloud Composer, Workflows, Glue, Step Functions, and S3.",
        "Orchestrate reliable data flows from transactional systems into analytical layers within a data-mesh and medallion-architecture framework.",
        "Lead data-quality initiatives: profiling heterogeneous databases, detecting and mass-correcting electronic invoicing inconsistencies, and delivering a repeatable audit pipeline that reduces manual reconciliation.",
      ],
    },
    {
      company: "Universidad Tecnológica de Pereira",
      role: "Lecturer",
      period: "January 2023 – July 2026",
      location: "Pereira, Colombia",
      highlights: [
        "Taught and supported technical development in engineering and data-oriented contexts.",
      ],
    },
    {
      company: "Universidad Tecnológica de Pereira",
      role: "Data science consultant, transport decarbonization",
      period: "February 2025 – September 2025",
      location: "Pereira, Colombia",
      highlights: [
        "Consulted on Colombia's transition to low- and zero-emission vehicle fleets, under an agreement between UNEP and the university.",
        "Led the automotive market study: baselines, fleet characterization, and scenarios for how an energy-efficiency standard could affect prices, demand, and sales.",
        "Benchmarked the technology of vehicles entering Colombia against other markets.",
        "Contributed to the design of the measurement, reporting, and verification (MRV) system: data requirements, validation protocols, and traceability.",
      ],
    },
    {
      company: "Universidad Tecnológica de Pereira",
      role: "Data analyst consultant",
      period: "August 2024 – December 2024",
      location: "Pereira, Colombia",
      highlights: [
        "Drove the analytics workstream for Colombia's first study on motorcycle fuel-efficiency standards and CO₂ labelling, for UPME.",
        "Modeled socio-economic impacts, mapped stakeholders, and co-authored technical reports and policy briefs.",
      ],
    },
    {
      company: "Centro de Innovación y Desarrollo Tecnológico",
      role: "Fullstack fundamentals lecturer",
      period: "November 2023 – July 2024",
      location: "Pereira, Colombia",
      highlights: [
        "Taught backend, frontend, and fullstack principles in a bootcamp curriculum.",
        "Covered Python, FastAPI, SQLAlchemy ORM, relational databases, HTML, CSS, JavaScript, React, and AWS.",
        "Students finished the course with a basic application deployed to a server.",
      ],
    },
    {
      company: "Universidad Tecnológica de Pereira",
      role: "Data analyst",
      period: "September 2022 – November 2022",
      location: "Pereira, Colombia",
      highlights: [
        "Analytics and data science for the oversight of a project developing electric vehicle prototypes for mass transit.",
      ],
    },
    {
      company: "Empresas Públicas de Medellín (EPM)",
      role: "Intern, Loss Management Unit",
      period: "January 2021 – January 2022",
      location: "Medellín, Colombia",
      highlights: [
        "Monitored and analyzed smart metering equipment for non-technical loss detection.",
        "Reduced balance preparation time from around 20 business days to 30–60 minutes, creating more time for analysis.",
        "Tracked connectivity and installation KPIs and explored smart meter alarms.",
      ],
    },
  ],
};
