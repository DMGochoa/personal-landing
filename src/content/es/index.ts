import type { ProfileContent } from "../../types";
import { about } from "./about";
import { contact } from "./contact";
import { education } from "./education";
import { experience } from "./experience";
import { hero } from "./hero";
import { labels, meta, nav } from "./meta";
import { projects } from "./projects";

/**
 * Ensamblador de contenido en espanol.
 * Este archivo junta las secciones en la forma que consume la app de React.
 */
export const es: ProfileContent = {
  locale: "es",
  meta,
  nav,
  hero,
  about,
  experience,
  projects,
  education,
  contact,
  labels,
};

