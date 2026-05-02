import type { ProfileContent } from "../../types";

/**
 * Featured projects for the English site.
 * Keep this curated. Add project cards with outcome, stack, links, and optional image paths from /public/images.
 */
export const projects: ProfileContent["projects"] = {
  eyebrow: "Portfolio",
  title: "Selected projects, ready to grow with curated entries.",
  description:
    "The first version keeps projects manual and intentional so only strong work is featured.",
  emptyState: "Add your first featured project in src/content/en/projects.ts.",
  items: [
    {
      title: "Data pipeline case study",
      description:
        "A prepared entry for a cloud data engineering project. Replace it with the pipeline outcome, sources, orchestration model, and measurable impact.",
      stack: ["Python", "React", "Cloud", "Data Engineering"],
      image: {
        src: "",
        alt: "Project screenshot or architecture preview",
        caption:
          "Recommended image: a clean screenshot, dashboard crop, architecture diagram, or demo screen. Save it as /images/project-name.jpg.",
      },
      highlights: [
        "Add the problem solved, data sources, architecture, and measurable impact.",
        "Include links to GitHub and a live demo when they are ready to share.",
      ],
      githubUrl: "https://github.com/DMGochoa",
      status: "Ready to complete",
    },
    {
      title: "Analytics dashboard case study",
      description:
        "A prepared entry for a dashboard or decision-support product. Use this for Tableau, BI, MRV, policy analysis, or operational analytics work.",
      stack: ["Tableau", "SQL", "Analytics", "Storytelling"],
      image: {
        src: "",
        alt: "Analytics dashboard screenshot",
        caption:
          "Recommended image: a dashboard crop with sensitive values removed. Save it as /images/analytics-dashboard.jpg.",
      },
      highlights: [
        "Describe the decision the dashboard supports and the audience that uses it.",
        "Add the main metrics, data refresh process, and visible business or policy outcome.",
      ],
      githubUrl: "https://github.com/DMGochoa",
      status: "Ready to complete",
    },
    {
      title: "Fullstack teaching app case study",
      description:
        "A prepared entry for a learning app, API, or fullstack prototype from teaching or bootcamp work.",
      stack: ["FastAPI", "React", "SQLAlchemy", "AWS"],
      image: {
        src: "",
        alt: "Fullstack application preview",
        caption:
          "Recommended image: app screen, API docs, or deployment diagram. Save it as /images/fullstack-app.jpg.",
      },
      highlights: [
        "Show the learning goal, the application scope, and what students or users could build with it.",
        "Include repository and deployment links when the project is cleaned for public viewing.",
      ],
      githubUrl: "https://github.com/DMGochoa",
      status: "Ready to complete",
    },
  ],
};

