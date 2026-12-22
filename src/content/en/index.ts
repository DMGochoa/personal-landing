import type { ProfileContent } from "../../types";
import { about } from "./about";
import { contact } from "./contact";
import { education } from "./education";
import { experience } from "./experience";
import { hero } from "./hero";
import { labels, meta, nav } from "./meta";
import { projects } from "./projects";
import { thesis } from "./thesis";

/**
 * English content assembler.
 * This file joins the section files into the shape consumed by the React app.
 */
export const en: ProfileContent = {
  locale: "en",
  meta,
  nav,
  hero,
  thesis,
  about,
  experience,
  projects,
  education,
  contact,
  labels,
};

