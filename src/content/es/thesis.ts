import type { ProfileContent } from "../../types";

/**
 * Tesis de maestría. Las cifras salen de la presentación de la defensa:
 * no redondear ni ampliar su alcance sin revisar la fuente.
 */
export const thesis: ProfileContent["thesis"] = {
  meta: {
    title: "Big data para cámaras de tráfico | Diego Moreno Gallón",
    description:
      "Tesis de maestría de Diego Moreno Gallón: una arquitectura de big data que lee el tráfico de una ciudad con Kafka, Spark, PostgreSQL y visión por computador.",
  },
  title: "Una ciudad que lee su propio tráfico",
  mapAlt:
    "Mapa animado de la red vial de Pereira: vehículos simulados recorren la ciudad y las cámaras se iluminan cuando detectan uno.",
  mapCaption:
    "Tráfico simulado sobre la red vial real de Pereira. Cada destello es una cámara leyendo una placa. Versión reducida del simulador de la tesis.",
  summary: [
    "Las cámaras de una ciudad producen más datos de los que un sistema tradicional puede procesar. Mi tesis propone una metodología para diseñar la infraestructura que los recibe, los interpreta y los convierte en respuestas.",
    "Cada componente se eligió midiendo hasta dónde sostiene la carga y dónde deja de hacerlo. El resultado es una arquitectura híbrida, probada por capas y luego de extremo a extremo en un prototipo local.",
  ],
  facts: [
    {
      label: "Título",
      value:
        "Desarrollo de una metodología de big data para la gestión de cámaras en tiempo real en el contexto de ciudad inteligente",
    },
    { label: "Programa", value: "Maestría en Ingeniería Eléctrica, Universidad Tecnológica de Pereira" },
    { label: "Resultado", value: "Sustentada con calificación sobresaliente" },
    { label: "Grado", value: "25 de febrero de 2027" },
    { label: "Dirección", value: "Germán A. Holguín Londoño y Mauricio Holguín Londoño, grupo GSEEA" },
  ],
  pipelineTitle: "De la cámara a la consulta en unos 3 segundos",
  pipeline: [
    { name: "Cámara", detail: "Video real de una vía urbana de Pereira." },
    { name: "Visión", detail: "YOLOv8m detecta la placa, ByteTrack sigue el vehículo y un OCR la lee." },
    { name: "Kafka", detail: "Recibe 25 000 eventos por segundo en un solo nodo, sin rechazar ninguno." },
    { name: "Spark y Delta Lake", detail: "Guardan el histórico y resuelven lo que recorre todo el volumen." },
    { name: "PostgreSQL", detail: "Responde las consultas puntuales, en cerca de 1 ms con índice." },
  ],
  findingsTitle: "Lo que mostraron los experimentos",
  findings: [
    {
      title: "Leer menos rinde más que agregar máquinas",
      body: "Spark parecía lento porque abría todo el lago de datos. Al filtrar por la columna de partición, la misma consulta sobre un millón de filas devuelve lo mismo unas 300 veces más rápido.",
      measure: "Reporte por cámara y hora, 1 millón de filas",
      bars: [
        { label: "Sin poda de particiones", value: 102, display: "102 s" },
        { label: "Con poda", value: 0.33, display: "0,33 s", highlight: true },
      ],
    },
    {
      title: "Ningún motor gana en todo",
      body: "PostgreSQL es imbatible buscando una placa. Spark gana desde un millón de filas cuando hay que recorrerlas todas, como al detectar una placa en dos cámaras en menos de dos minutos.",
      measure: "Alertas, 15 millones de filas",
      bars: [
        { label: "PostgreSQL", value: 35.3, display: "35,3 s" },
        { label: "Spark", value: 3, display: "3,0 s", highlight: true },
      ],
    },
    {
      title: "Una segunda opinión corrige sin frenar",
      body: "Un OCR rápido responde en línea y un modelo más preciso revisa después las lecturas dudosas. La prueba usó 27 placas de un video real.",
      measure: "Placas leídas correctamente",
      bars: [
        { label: "Solo OCR rápido", value: 59.3, display: "59,3 %" },
        { label: "Con segunda opinión", value: 81.5, display: "81,5 %", highlight: true },
      ],
    },
  ],
  outputsTitle: "Productos de la investigación",
  outputs: [
    {
      title:
        "Relational or Distributed? A Scaling Study of Frequent Itemset Mining over Urban License Plate Detections for Smart City Platforms",
      status: "Artículo sometido a la revista Smart Cities (MDPI)",
      detail:
        "D. A. Moreno-Gallón, K. D. Ortega-Quiñones, D. Buitrago-Largo, M. Holguín-Londoño y G. A. Holguín-Londoño.",
    },
    {
      title: "Detector y lector de placas vehiculares",
      status: "Activo de conocimiento en registro ante la Universidad Tecnológica de Pereira",
      detail: "Detección con mAP@0.5 de 0,986 a 88 cuadros por segundo, validada en laboratorio (TRL 4).",
    },
  ],
};
