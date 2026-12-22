import type { ProfileContent } from "../../types";
import { education } from "./education";
import { experience } from "./experience";
import { hero } from "./hero";
import { labels, meta, nav } from "./meta";
import { projects } from "./projects";
import { skills } from "./skills";
import { thesis } from "./thesis";

/**
 * Ensamblador de contenido en español.
 * Este archivo junta las secciones en la forma que consume la app de React.
 */
export const es: ProfileContent = {
  locale: "es",
  meta,
  nav,
  hero,
  thesis,
  experience,
  projects,
  skills,
  education,
  labels,
};

