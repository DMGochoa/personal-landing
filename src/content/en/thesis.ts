import type { ProfileContent } from "../../types";

/**
 * Master's thesis. Figures come from the defense slides:
 * do not round them or widen their scope without checking the source.
 */
export const thesis: ProfileContent["thesis"] = {
  meta: {
    title: "Big data for traffic cameras | Diego Moreno Gallón",
    description:
      "Diego Moreno Gallón's master's thesis: a big data architecture that reads a city's traffic with Kafka, Spark, PostgreSQL, and computer vision.",
  },
  title: "A city that reads its own traffic",
  mapAlt:
    "Animated map of Pereira's road network: simulated vehicles cross the city and cameras light up when they detect one.",
  mapCaption:
    "Simulated traffic on Pereira's real road network. Each flash is a camera reading a plate. A reduced version of the thesis simulator.",
  summary: [
    "A city's cameras produce more data than a traditional system can process. My thesis proposes a methodology for designing the infrastructure that receives that data, interprets it, and turns it into answers.",
    "Each component was chosen by measuring how far it holds the load and where it stops. The result is a hybrid architecture, tested layer by layer and then end to end in a local prototype.",
  ],
  facts: [
    {
      label: "Title",
      value:
        "Development of a big data methodology for real-time camera management in the context of smart cities (original in Spanish)",
    },
    { label: "Program", value: "Master's in Electrical Engineering, Universidad Tecnológica de Pereira" },
    { label: "Result", value: "Defended with an outstanding grade (sobresaliente)" },
    { label: "Graduation", value: "February 25, 2027" },
    { label: "Advisors", value: "Germán A. Holguín Londoño and Mauricio Holguín Londoño, GSEEA research group" },
  ],
  pipelineTitle: "From camera to query in about 3 seconds",
  pipeline: [
    { name: "Camera", detail: "Real video from an urban road in Pereira." },
    { name: "Vision", detail: "YOLOv8m finds the plate, ByteTrack follows the vehicle, and OCR reads it." },
    { name: "Kafka", detail: "Takes in 25,000 events per second on a single node without rejecting any." },
    { name: "Spark and Delta Lake", detail: "Store the history and answer whatever scans the full volume." },
    { name: "PostgreSQL", detail: "Answers point queries, in about 1 ms with an index." },
  ],
  findingsTitle: "What the experiments showed",
  findings: [
    {
      title: "Reading less beats adding machines",
      body: "Spark looked slow because it was opening the whole data lake. Filtering on the partition column makes the same query over one million rows return the same result about 300 times faster.",
      measure: "Report by camera and hour, 1 million rows",
      bars: [
        { label: "Without partition pruning", value: 102, display: "102 s" },
        { label: "With pruning", value: 0.33, display: "0.33 s", highlight: true },
      ],
    },
    {
      title: "No engine wins everywhere",
      body: "PostgreSQL is unbeatable at finding one plate. Spark wins from one million rows when all of them must be scanned, such as spotting a plate at two cameras within two minutes.",
      measure: "Alerts, 15 million rows",
      bars: [
        { label: "PostgreSQL", value: 35.3, display: "35.3 s" },
        { label: "Spark", value: 3, display: "3.0 s", highlight: true },
      ],
    },
    {
      title: "A second opinion corrects without slowing down",
      body: "A fast OCR engine answers in real time, and a more accurate model reviews doubtful readings afterwards. The test used 27 plates from a real video.",
      measure: "Plates read correctly",
      bars: [
        { label: "Fast OCR only", value: 59.3, display: "59.3%" },
        { label: "With second opinion", value: 81.5, display: "81.5%", highlight: true },
      ],
    },
  ],
  outputsTitle: "Research outputs",
  outputs: [
    {
      title:
        "Relational or Distributed? A Scaling Study of Frequent Itemset Mining over Urban License Plate Detections for Smart City Platforms",
      status: "Article submitted to the journal Smart Cities (MDPI)",
      detail:
        "D. A. Moreno-Gallón, K. D. Ortega-Quiñones, D. Buitrago-Largo, M. Holguín-Londoño, and G. A. Holguín-Londoño.",
    },
    {
      title: "Vehicle license plate detector and reader",
      status: "Knowledge asset being registered with Universidad Tecnológica de Pereira",
      detail: "Detection at 0.986 mAP@0.5 and 88 frames per second, validated in the laboratory (TRL 4).",
    },
  ],
};
