import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MAP_SIZE } from "../data/cameras";
import { createSimulation, type Simulation } from "./trafficSimulation";

const ROADS_SRC = "/images/pereira-roads.webp";
/** Area covered by the cameras, in map px. It is what the view frames. */
const CORRIDOR = { x: 295, y: 222, w: 570, h: 248 };
const DESKTOP_WIDTH = 1024;

/** Desktop: the corridor sits to the right of the headline. Narrow screens: it fills the width. */
function frameCorridor(width: number, height: number, centerY: number) {
  const wide = width >= DESKTOP_WIDTH;
  const target = wide
    ? { x: width * 0.47, w: width * 0.5, cy: height * centerY }
    : { x: width * 0.03, w: width * 0.94, cy: height * 0.5 };
  const scale = target.w / CORRIDOR.w;
  return {
    scale,
    x: target.x - CORRIDOR.x * scale,
    y: target.cy - (CORRIDOR.y + CORRIDOR.h / 2) * scale,
  };
}

function draw(
  canvas: HTMLCanvasElement,
  simulation: Simulation,
  roads: HTMLImageElement,
  centerY: number
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }

  const view = frameCorridor(width, height, centerY);
  const px = (width < 640 ? 0.7 : 1) / view.scale; // mark unit: one screen px, smaller on phones
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.setTransform(ratio * view.scale, 0, 0, ratio * view.scale, ratio * view.x, ratio * view.y);

  if (roads.complete && roads.naturalWidth) {
    context.globalAlpha = 0.5;
    context.drawImage(roads, 0, 0, MAP_SIZE.w, MAP_SIZE.h);
    context.globalAlpha = 1;
  }

  const { nodes } = simulation;
  context.strokeStyle = "rgba(156, 199, 182, 0.55)";
  context.lineWidth = 1.2 * px;
  context.beginPath();
  for (const [a, b] of simulation.roads) {
    context.moveTo(nodes[a].x, nodes[a].y);
    context.lineTo(nodes[b].x, nodes[b].y);
  }
  context.stroke();

  const dot = (x: number, y: number, radius: number) => {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
  };

  context.fillStyle = "#9cc7b6";
  for (const node of nodes) {
    dot(node.x, node.y, (1.4 + node.weight * 2) * px);
    context.fill();
  }

  context.fillStyle = "#ffffff";
  for (const vehicle of simulation.vehicles) {
    const { x, y } = simulation.position(vehicle);
    dot(x, y, 2.2 * px);
    context.fill();
  }

  for (const node of nodes) {
    if (node.pulse < 0) continue;
    const fade = 1 - node.pulse;
    context.fillStyle = `rgba(255, 207, 0, ${fade})`;
    dot(node.x, node.y, (2.4 + node.weight * 2.4) * px);
    context.fill();
    context.strokeStyle = `rgba(255, 207, 0, ${fade * 0.7})`;
    context.lineWidth = 1.4 * px;
    dot(node.x, node.y, (4 + node.pulse * 12) * px);
    context.stroke();
  }
}

export function TrafficMap({
  alt,
  caption,
  centerY = 0.5,
  pauseLabel,
  playLabel,
}: {
  alt: string;
  /** Without a caption the map works as a backdrop: only the credit and the pause button show. */
  caption?: string;
  /** Vertical centre of the cameras on wide screens, as a fraction of the height. */
  centerY?: number;
  pauseLabel: string;
  playLabel: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simulationRef = useRef<Simulation | null>(null);
  const roadsRef = useRef<HTMLImageElement | null>(null);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Static picture: first paint, image load, and resizes.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!simulationRef.current) {
      simulationRef.current = createSimulation();
      for (let i = 0; i < 40; i++) simulationRef.current.step(0.03);
    }
    const simulation = simulationRef.current;
    const roads = new Image();
    roadsRef.current = roads;
    const render = () => draw(canvas, simulation, roads, centerY);
    roads.onload = render;
    roads.src = ROADS_SRC;

    const observer = new ResizeObserver(render);
    observer.observe(canvas);
    return () => {
      roads.onload = null;
      observer.disconnect();
    };
  }, [centerY]);

  // Animation: only while playing and on screen.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !playing) return;

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const seconds = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (simulationRef.current && roadsRef.current) {
        simulationRef.current.step(seconds);
        draw(canvas, simulationRef.current, roadsRef.current, centerY);
      }
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [centerY, playing]);

  return (
    <>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className={`w-full print:hidden ${caption ? "h-72 sm:h-96" : "h-60 sm:h-72"} lg:absolute lg:inset-0 lg:h-full lg:[mask-image:linear-gradient(to_right,transparent_12%,rgba(0,0,0,0.25)_38%,black_52%)]`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-[#06352a] to-transparent lg:block print:hidden"
      />
      <div className={`mx-auto flex w-full max-w-[76rem] gap-4 px-5 print:hidden ${
          caption
            ? "relative items-start pb-8 lg:justify-end"
            : "absolute inset-x-0 bottom-24 items-center justify-end lg:bottom-28"
        }`}>
        <p
          className={`max-w-md text-sm leading-6 text-white/80 ${caption ? "" : "rounded-full bg-[#06352a]/80 px-3 py-1"}`}
        >
          {caption ? `${caption} ` : null}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noreferrer"
            className="whitespace-nowrap underline underline-offset-2 hover:text-white"
          >
            © OpenStreetMap
          </a>
        </p>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? pauseLabel : playLabel}
          title={playing ? pauseLabel : playLabel}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 bg-[#06352a]/80 text-white transition-colors hover:bg-sign"
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </div>
    </>
  );
}
