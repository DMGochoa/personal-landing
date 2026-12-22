import type { ProfileContent } from "../../types";

/** Primer pantallazo: quién es Diego, qué hace y la leyenda del mapa animado. */
export const hero: ProfileContent["hero"] = {
  name: "Diego Moreno Gallón",
  role: "Ingeniero de datos e ingeniero eléctrico en Pereira, Colombia",
  subtitle:
    "Construyo plataformas de datos en la nube que llevan la información desde donde se genera hasta donde se decide. En mi maestría lo hice con cámaras de tráfico a escala de ciudad.",
  primaryCta: "Ver la tesis",
  secondaryCta: "Contactarme",
  mapAlt:
    "Mapa animado de la red vial de Pereira: vehículos simulados recorren la ciudad y las cámaras se iluminan cuando detectan uno.",
  mapCaption:
    "Tráfico simulado sobre la red vial real de Pereira. Cada destello es una cámara leyendo una placa. Versión reducida del simulador de mi tesis.",
};
