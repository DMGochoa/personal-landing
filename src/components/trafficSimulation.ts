import { cameras } from "../data/cameras";

/**
 * Reduced version of the thesis traffic simulator. Vehicles pick a random origin and
 * destination, follow the shortest path between neighbouring cameras, and every camera
 * they cross registers a detection. Coordinates are px of the 1125x645 road map.
 */
const NEIGHBOUR_DISTANCE = 13.5;
const VEHICLES = 55;
const PULSE_SECONDS = 1.1;

type Camera = { x: number; y: number; weight: number; pulse: number; links: Array<[number, number]> };
type Vehicle = { path: number[]; segment: number; progress: number; speed: number };

const pick = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

export function createSimulation() {
  const nodes: Camera[] = cameras.map(([x, y, betweenness]) => ({
    x,
    y,
    weight: (betweenness - 0.04) / 0.12,
    pulse: -1,
    links: [],
  }));
  const roads: Array<[number, number]> = [];

  nodes.forEach((a, i) => {
    for (let j = i + 1; j < nodes.length; j++) {
      const distance = Math.hypot(a.x - nodes[j].x, a.y - nodes[j].y);
      if (distance <= NEIGHBOUR_DISTANCE) {
        a.links.push([j, distance]);
        nodes[j].links.push([i, distance]);
      }
    }
  });

  // Draw a diagonal only when no straight pair of links already joins both cameras.
  nodes.forEach((node, i) => {
    for (const [j, distance] of node.links) {
      if (j < i) continue;
      const redundant = node.links.some(
        ([k, d]) => d < distance && nodes[k].links.some(([m, e]) => m === j && e < distance)
      );
      if (!redundant) roads.push([i, j]);
    }
  });

  function shortestPath(from: number, to: number): number[] | null {
    const distance = new Float64Array(nodes.length).fill(Infinity);
    const previous = new Int32Array(nodes.length).fill(-1);
    const visited = new Uint8Array(nodes.length);
    distance[from] = 0;

    for (;;) {
      let current = -1;
      for (let i = 0; i < nodes.length; i++) {
        if (!visited[i] && distance[i] < Infinity && (current < 0 || distance[i] < distance[current])) {
          current = i;
        }
      }
      if (current < 0) return null;
      if (current === to) break;
      visited[current] = 1;
      for (const [next, length] of nodes[current].links) {
        if (distance[current] + length < distance[next]) {
          distance[next] = distance[current] + length;
          previous[next] = current;
        }
      }
    }

    const path: number[] = [];
    for (let node = to; node >= 0; node = previous[node]) path.push(node);
    return path.reverse();
  }

  const indexes = nodes.map((_, i) => i);
  const vehicles: Vehicle[] = [];

  function spawn(alreadyOnRoute: boolean) {
    for (let attempt = 0; attempt < 20; attempt++) {
      const path = shortestPath(pick(indexes), pick(indexes));
      if (path && path.length >= 6) {
        vehicles.push({
          path,
          segment: alreadyOnRoute ? Math.floor(Math.random() * (path.length - 2)) : 0,
          progress: 0,
          speed: 9 + Math.random() * 12,
        });
        return;
      }
    }
  }

  for (let i = 0; i < VEHICLES; i++) spawn(true);

  function step(seconds: number) {
    for (const node of nodes) {
      if (node.pulse >= 0) {
        node.pulse += seconds / PULSE_SECONDS;
        if (node.pulse > 1) node.pulse = -1;
      }
    }

    for (let i = vehicles.length - 1; i >= 0; i--) {
      const vehicle = vehicles[i];
      const a = nodes[vehicle.path[vehicle.segment]];
      const b = nodes[vehicle.path[vehicle.segment + 1]];
      vehicle.progress += (vehicle.speed * seconds) / Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
      if (vehicle.progress >= 1) {
        vehicle.progress = 0;
        vehicle.segment += 1;
        b.pulse = 0;
        if (vehicle.segment >= vehicle.path.length - 1) vehicles.splice(i, 1);
      }
    }

    // At most one new route per frame: each one runs a shortest-path search.
    if (vehicles.length < VEHICLES) spawn(false);
  }

  function position(vehicle: Vehicle) {
    const a = nodes[vehicle.path[vehicle.segment]];
    const b = nodes[vehicle.path[vehicle.segment + 1]];
    return { x: a.x + (b.x - a.x) * vehicle.progress, y: a.y + (b.y - a.y) * vehicle.progress };
  }

  return { nodes, roads, vehicles, step, position };
}

export type Simulation = ReturnType<typeof createSimulation>;
