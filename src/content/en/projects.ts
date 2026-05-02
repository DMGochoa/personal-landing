import type { ProfileContent } from "../../types";

/**
 * Featured projects for the English site.
 * Keep this curated. Replace the placeholder with public-ready case studies once they are documented.
 */
export const projects: ProfileContent["projects"] = {
  eyebrow: "Portfolio",
  title: "Projects will be added as curated case studies.",
  description:
    "This section is prepared for selected work, but it will stay as a placeholder until the first public-ready project is documented.",
  emptyState: "Add your first featured project in src/content/en/projects.ts.",
  items: [
    {
      title: "Project showcase coming soon",
      description:
        "This placeholder keeps the portfolio structure ready for a strong case study with problem context, architecture, stack, impact, and links.",
      stack: ["Data Engineering", "Analytics", "Cloud", "Fullstack"],
      highlights: [
        "Use this area for selected projects only, not a full list of repositories.",
        "Add screenshots, GitHub links, demos, and measurable outcomes when the project is ready.",
      ],
      githubUrl: "https://github.com/DMGochoa",
      status: "Placeholder",
    },
  ],
};

