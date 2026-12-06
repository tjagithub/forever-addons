// Travel times over a graph of places joined by flights and boats, with walking between any two places on the same
// continent (baked navmesh walks between known places, else a straight line); then the quickest order to visit stops.
import { BOATS, FLIGHTS, NODES } from "./data";
import { ALPHABET, LIFT, MIN_LINE, NO_WAY, OFFSET, SHARES, STEP, WALKS } from "./walks";

export type Kind = "walk" | "fly" | "boat" | "port";
/** key names the place in the baked walks (WALKS), when it is a flight master or dock. */
export interface Place { cont: number; north: number; west: number; name: string; key?: string }
interface Edge { to: number; secs: number; kind: Kind }
export interface Hop { kind: Kind; to: number; secs: number }
export interface Tree { secs: number[]; prev: number[]; kind: Kind[] }

export class Graph {
  readonly places: Place[] = [];
  readonly edges: Edge[][] = [];
  /** Teleports, usable from any place: secs is the cast, a loading screen adds LOAD across continents. */
  readonly ports: Edge[] = [];
  /** Each place's row in its continent's WALKS, or -1. */
  readonly row: number[] = [];
  /** Yards per second in water: 4.72, half as fast again in Aquatic Form. */
  swim = SWIM;
  add(p: Place): number {
    this.places.push(p);
    this.edges.push([]);
    this.row.push(p.key === undefined ? -1 : (walkRow(p.cont)[p.key] ?? -1));
    return this.places.length - 1;
  }
  link(a: number, b: number, secs: number, kind: Kind): void {
    this.edges[a].push({ to: b, secs, kind });
  }
  teleport(to: number, secs: number): void {
    this.ports.push({ to, secs, kind: "port" });
  }
}

const LOAD = 2;
/** Real walks run this much longer than the straight line (median over 3,154 Forever place pairs on walking maps). */
const DETOUR = 1.4;
const SWIM = 4.72;

/** Character code to level, the lookup table for WALKS cells. */
const LEVEL: Record<number, number> = {};
for (let i = 0; i < ALPHABET.length; i++) LEVEL[string.byte(ALPHABET, i + 1)] = i;

const rows: Record<number, Record<string, number>> = {};
function walkRow(cont: number): Record<string, number> {
  let r = rows[cont];
  if (r === undefined) {
    r = {};
    const w = WALKS[cont];
    if (w !== undefined) w.keys.forEach((k, i) => (r![k] = i));
    rows[cont] = r;
  }
  return r;
}

/** Seconds on foot from a to b by the baked walks, or undefined when either is not a known place. */
function bakedWalk(g: Graph, a: number, b: number, speed: number): number | undefined {
  const i = g.row[a], j = g.row[b];
  if (i < 0 || j < 0) return undefined;
  const w = WALKS[g.places[a].cont], at = i * w.keys.length + j;
  const k = LEVEL[string.byte(w.run, at + 1)];
  if (k === NO_WAY) return math.huge;
  const p = g.places[a], q = g.places[b];
  const yards = math.max(math.sqrt((p.north - q.north) ** 2 + (p.west - q.west) ** 2), MIN_LINE) * STEP ** (k - OFFSET);
  const v = LEVEL[string.byte(w.swim, at + 1)], wet = yards * ((v % (SHARES + 1)) / SHARES) ** 2;
  return (yards - wet) / speed + wet / g.swim + math.floor(v / (SHARES + 1)) * LIFT;
}

const usable = (f: number, faction: number) => f === 3 || f === faction;

/** Flight masters and docks a faction (1 Alliance, 2 Horde) can use; known, when given, limits the flight masters. */
export function travelGraph(faction: number, known?: Record<number, boolean>): Graph {
  const g = new Graph();
  const index: Record<number, number> = {};
  for (const [key, n] of pairs(NODES)) {
    const id = key as number;
    if (usable(n[3], faction) && (known === undefined || known[id])) index[id] = g.add({ cont: n[0], north: n[1], west: n[2], name: n[4], key: "t" + id });
  }
  for (let i = 0; i + 2 < FLIGHTS.length; i += 3) {
    const a = index[FLIGHTS[i]], b = index[FLIGHTS[i + 1]];
    if (a !== undefined && b !== undefined) g.link(a, b, FLIGHTS[i + 2], "fly");
  }
  for (let i = 0; i < BOATS.length; i++) {
    const [c1, n1, w1, c2, n2, w2, secs, f, name] = BOATS[i];
    if (!usable(f, faction)) continue;
    const a = g.add({ cont: c1, north: n1, west: w1, name, key: "d" + i + "a" });
    const b = g.add({ cont: c2, north: n2, west: w2, name, key: "d" + i + "b" });
    g.link(a, b, secs, "boat");
    g.link(b, a, secs, "boat");
  }
  return g;
}

/** Quickest times from src to every place (Dijkstra on the dense graph; walking links every pair on a continent). */
export function shortest(g: Graph, src: number, speed: number): Tree {
  const n = g.places.length;
  const secs: number[] = [], prev: number[] = [], kind: Kind[] = [], done: boolean[] = [];
  for (let i = 0; i < n; i++) {
    secs.push(math.huge);
    prev.push(-1);
    kind.push("walk");
    done.push(false);
  }
  secs[src] = 0;
  for (let k = 0; k < n; k++) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!done[i] && (u < 0 || secs[i] < secs[u])) u = i;
    if (u < 0 || secs[u] === math.huge) break;
    done[u] = true;
    const a = g.places[u];
    for (let v = 0; v < n; v++) {
      const b = g.places[v];
      if (done[v] || b.cont !== a.cont) continue;
      const t = secs[u] + (bakedWalk(g, u, v, speed) ?? (DETOUR * math.sqrt((a.north - b.north) ** 2 + (a.west - b.west) ** 2)) / speed);
      if (t < secs[v]) {
        secs[v] = t;
        prev[v] = u;
        kind[v] = "walk";
      }
    }
    for (const e of [...g.edges[u], ...g.ports]) {
      const t = secs[u] + e.secs + (e.kind === "port" && g.places[e.to].cont !== a.cont ? LOAD : 0);
      if (t < secs[e.to]) {
        secs[e.to] = t;
        prev[e.to] = u;
        kind[e.to] = e.kind;
      }
    }
  }
  return { secs, prev, kind };
}

/** The hops from a tree's source to dst, with runs of flights and of walks merged into one hop each. */
export function hops(tree: Tree, dst: number): Hop[] {
  const back: Hop[] = [];
  for (let v = dst; tree.prev[v] >= 0; v = tree.prev[v]) back.push({ kind: tree.kind[v], to: v, secs: tree.secs[v] - tree.secs[tree.prev[v]] });
  const out: Hop[] = [];
  for (let i = back.length - 1; i >= 0; i--) {
    const h = back[i], last = out[out.length - 1];
    if (last !== undefined && last.kind === h.kind && h.kind !== "boat" && h.kind !== "port") {
      last.to = h.to;
      last.secs += h.secs;
    } else out.push(h);
  }
  return out;
}

function pathCost(d: number[][], p: number[]): number {
  let t = 0;
  for (let i = 1; i < p.length; i++) t += d[p[i - 1]][p[i]];
  return t;
}

/** Nearest neighbour from 0, then 2-opt moves that shorten the open path. */
function greedy(d: number[][]): number[] {
  const k = d.length - 1;
  const p = [0], left: boolean[] = [];
  for (let i = 0; i <= k; i++) left.push(i > 0);
  for (let s = 0; s < k; s++) {
    let best = -1;
    for (let j = 1; j <= k; j++) if (left[j] && (best < 0 || d[p[s]][j] < d[p[s]][best])) best = j;
    left[best] = false;
    p.push(best);
  }
  for (let better = true; better; ) {
    better = false;
    for (let i = 1; i < k; i++)
      for (let j = i + 1; j <= k; j++) {
        const q = [...p.slice(0, i), ...p.slice(i, j + 1).reverse(), ...p.slice(j + 1)];
        if (pathCost(d, q) < pathCost(d, p) - 0.5) {
          p.splice(0, p.length, ...q);
          better = true;
        }
      }
  }
  return p.slice(1);
}

/** Best order (indices 1..k) for an open path from 0 through every other point; exact up to 12 points. */
export function bestOrder(d: number[][]): number[] {
  const k = d.length - 1;
  if (k > 12) return greedy(d);
  const pow: number[] = [];
  for (let j = 0; j < k; j++) pow.push(2 ** j);
  const has = (mask: number, j: number) => math.floor(mask / pow[j]) % 2 === 1;
  const cost: Record<number, number> = {}, from: Record<number, number> = {};
  for (let j = 0; j < k; j++) cost[pow[j] * k + j] = d[0][j + 1];
  const full = 2 ** k - 1;
  for (let mask = 1; mask <= full; mask++)
    for (let j = 0; j < k; j++) {
      const c = cost[mask * k + j];
      if (c === undefined || !has(mask, j)) continue;
      for (let m = 0; m < k; m++) {
        if (has(mask, m)) continue;
        const key = (mask + pow[m]) * k + m, t = c + d[j + 1][m + 1];
        if (t < (cost[key] ?? math.huge)) {
          cost[key] = t;
          from[key] = j;
        }
      }
    }
  let j = -1;
  for (let m = 0; m < k; m++) if (j < 0 || cost[full * k + m] < cost[full * k + j]) j = m;
  const order: number[] = [];
  for (let mask = full; j >= 0; ) {
    order.push(j + 1);
    const p = from[mask * k + j] ?? -1;
    mask -= pow[j];
    j = p;
  }
  return order.reverse();
}

export interface Plan { order: number[]; legs: Hop[][]; secs: number[] }

/** Visits every stop (graph places) from start; order holds indices into stops, legs and secs one per visit. */
export function plan(g: Graph, start: number, stops: number[], speed: number): Plan {
  const pts = [start, ...stops];
  const trees = pts.map((p) => shortest(g, p, speed));
  const d = trees.map((t) => pts.map((p) => t.secs[p]));
  const result: Plan = { order: [], legs: [], secs: [] };
  let cur = 0;
  for (const i of bestOrder(d)) {
    result.order.push(i - 1);
    result.legs.push(hops(trees[cur], pts[i]));
    result.secs.push(d[cur][i]);
    cur = i;
  }
  return result;
}
