import type { ProfileContent } from "../../types";

/** Selected projects. `pageUrl` links to a page of its own within the site. */
export const projects: ProfileContent["projects"] = {
  title: "Projects",
  items: [
    {
      title: "Big data for traffic cameras in smart cities",
      context: "Master's thesis, defended with an outstanding grade",
      description:
        "A methodology for designing the infrastructure that receives video from a city's cameras, reads licence plates, and answers traffic queries, tested with a local prototype.",
      highlights: [
        "From camera to query in about 3 seconds, with no lost or duplicated events.",
        "PostgreSQL and Spark compared on up to 15 million simulated detections in Pereira.",
        "Article submitted to the journal Smart Cities (MDPI).",
      ],
      stack: ["Kafka", "Spark", "Delta Lake", "PostgreSQL", "YOLOv8", "OCR"],
      image: {
        src: "/images/project-smart-city-cameras.webp",
        alt: "Road map of Pereira with the simulated cameras that detect vehicles",
      },
      pageUrl: "/projects/smart-city-cameras",
    },
  ],
};
