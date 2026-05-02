import type { ProfileContent } from "../../types";

/**
 * Professional experience for the English site.
 * Add roles in reverse chronological order. Each item should describe outcomes, scope, and tools.
 */
export const experience: ProfileContent["experience"] = {
  eyebrow: "Professional path",
  title: "Experience across data engineering, analytics, consulting, and education.",
  description:
    "Selected roles from LinkedIn profile, structured for easy updates as the portfolio evolves.",
  items: [
    {
      company: "Quind",
      role: "Data Engineer",
      period: "August 2024 - Present",
      highlights: [
        "Design and build PySpark pipelines on Google Cloud and AWS across BigQuery, Dataproc, Cloud Composer, Workflows, Glue, Step Functions, and S3.",
        "Orchestrate reliable data flows from transactional systems into analytical layers within a data-mesh and medallion-architecture framework.",
        "Lead data-quality initiatives that profile heterogeneous databases, uncover electronic invoicing inconsistencies, and automate mass remediation.",
      ],
    },
    {
      company: "Universidad Tecnologica de Pereira",
      role: "Lecturer and Data Science Consultant",
      period: "January 2023 - Present",
      location: "Pereira, Colombia",
      highlights: [
        "Teach and support technical development in engineering and data-oriented contexts.",
        "Contributed to transport decarbonization and MRV work for low- and zero-emission vehicle fleet transition in Colombia.",
        "Led market analytics, technology benchmarking, and scenario-based analyses for vehicle efficiency policy discussions.",
      ],
    },
    {
      company: "Universidad Tecnologica de Pereira",
      role: "Data Analyst Consultant",
      period: "August 2024 - December 2024",
      location: "Pereira, Colombia",
      highlights: [
        "Drove the analytics workstream for Colombia's first study on motorcycle fuel-efficiency standards and CO2 labelling.",
        "Modeled socio-economic impacts, mapped stakeholders, and co-authored technical reports and policy briefs.",
      ],
    },
    {
      company: "Centro de Innovacion y Desarrollo Tecnologico",
      role: "Fundamentals Fullstack Professor",
      period: "November 2023 - July 2024",
      location: "Pereira, Colombia",
      highlights: [
        "Taught backend, frontend, and fullstack principles in a bootcamp curriculum.",
        "Covered Python, FastAPI, SQLAlchemy ORM, relational databases, HTML, CSS, JavaScript, React, and AWS.",
      ],
    },
    {
      company: "Empresas Publicas de Medellin - EPM",
      role: "Loss Management Unit Intern",
      period: "January 2021 - January 2022",
      location: "Medellin, Colombia",
      highlights: [
        "Monitored and analyzed smart metering equipment for non-technical loss detection.",
        "Reduced balance preparation time from around 20 business days to 30-60 minutes, creating more time for analysis.",
        "Tracked connectivity and installation KPIs and explored smart meter alarms.",
      ],
    },
  ],
};

