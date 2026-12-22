import type { ProfileContent } from "../../types";

/** First screen: who Diego is, what the work is about, and the caption of the animated map. */
export const hero: ProfileContent["hero"] = {
  name: "Diego Moreno Gallón",
  role: "Data engineer and electrical engineer in Pereira, Colombia",
  subtitle:
    "I build cloud data platforms that carry information from where it is generated to where decisions are made. For my master's thesis, I did it with traffic cameras at city scale.",
  primaryCta: "See the thesis",
  secondaryCta: "Contact me",
  mapAlt:
    "Animated map of Pereira's road network: simulated vehicles cross the city and cameras light up when they detect one.",
  mapCaption:
    "Simulated traffic on Pereira's real road network. Each flash is a camera reading a plate. A reduced version of my thesis simulator.",
};
