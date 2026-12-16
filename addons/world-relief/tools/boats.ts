// Boat timelines from the transport paths, moved as the server moves them: 30 yd/s, 1 yd/s² at each stop.
// Usage: bun tools/boats.ts <extract dir> (needs TaxiPathNode.db2); writes src/boats-data.ts.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { $ } from "bun";
import { PORTS } from "../src/ports-data";

const EXT = process.env.DB2_EXTENSION ?? "/Volumes/dock/repos/tools/duckdb-db2/build/release/wow_db2.duckdb_extension";
const DEFS = process.env.WOWDBDEFS ?? "/Volumes/dock/repos/lib-docs/libs/wowdev/WoWDBDefs@master/definitions/";
const SPEED = 30, ACCEL = 1, SEA = 20, STEP = 4, NEAR = 400;
// Loop seconds measured by VMaNGOS for the old routes; the rest keep the computed time.
const KNOWN: Record<number, number> = { 241: 350.818, 292: 329.313, 293: 316.251, 295: 295.579, 303: 317.04 };
const dir = process.argv[2];

interface Node { path: number; c: number; x: number; y: number; z: number; delay: number }
interface Point { c: number; n: number; w: number; d: number }

const sql = `LOAD '${EXT}'; SELECT PathID path, ContinentID c, Loc_0 x, Loc_1 y, Loc_2 z, Delay delay
  FROM read_db2('${join(dir, "TaxiPathNode.db2")}', dbd := '${DEFS}TaxiPathNode.dbd') ORDER BY PathID, NodeIndex`;
const nodes: Node[] = JSON.parse(await $`duckdb -unsigned -json -c ${sql}`.text());
const paths = new Map<number, Node[]>();
for (const n of nodes) paths.set(n.path, [...(paths.get(n.path) ?? []), n]);

const spline = (a: number, b: number, c: number, d: number, t: number) =>
  0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);

/** The path as points with distance travelled; a change of continent is a jump that takes no distance. */
function trace(list: Node[]) {
  const runs: Node[][] = [];
  for (const n of list) {
    const run = runs.at(-1);
    if (run && run[0].c === n.c) run.push(n);
    else runs.push([n]);
  }
  const points: Point[] = [];
  const stops: { d: number; delay: number; north: number; west: number; c: number }[] = [];
  let d = 0;
  for (const run of runs) {
    // The end nodes of each run only shape the curve; the ship never sails to them.
    for (let i = 1; i < run.length - 1; i++) {
      const [a, b, c, e] = [run[i - 1] ?? run[i], run[i], run[i + 1] ?? run[i], run[i + 2] ?? run[i + 1] ?? run[i]];
      if (i === 1) points.push({ c: b.c, n: b.x, w: b.y, d });
      if (b.delay > 0) stops.push({ d, delay: b.delay, north: b.x, west: b.y, c: b.c });
      if (i === run.length - 2) break;
      for (let k = 1; k <= 16; k++) {
        const n = spline(a.x, b.x, c.x, e.x, k / 16), w = spline(a.y, b.y, c.y, e.y, k / 16);
        const last = points.at(-1)!;
        d += Math.hypot(n - last.n, w - last.w);
        points.push({ c: b.c, n, w, d });
      }
    }
  }
  return { points, stops, length: d };
}

const legTime = (d: number) => (d >= (SPEED * SPEED) / ACCEL ? d / SPEED + SPEED / ACCEL : 2 * Math.sqrt(d / ACCEL));

/** Distance covered t seconds into a leg of length d. */
function covered(d: number, t: number): number {
  const total = legTime(d), ramp = Math.min(SPEED / ACCEL, total / 2);
  if (t < ramp) return 0.5 * ACCEL * t * t;
  if (t > total - ramp) return d - 0.5 * ACCEL * (total - t) ** 2;
  return 0.5 * ACCEL * ramp * ramp + SPEED * (t - ramp);
}

const rows: string[] = [];
for (const [path, list] of paths) {
  if (list.some((n) => n.z > SEA || n.c > 1) || !list.some((n) => n.delay > 0)) continue;
  const { points, stops, length } = trace(list);
  const keys: number[] = [];
  const calls: string[] = [];
  let t = 0;
  const at = (d: number, time: number) => {
    const d2 = ((d % length) + length) % length;
    const i = Math.max(1, points.findIndex((p) => p.d >= d2));
    const a = points[i - 1], b = points[i];
    const f = a.c === b.c && b.d > a.d ? (d2 - a.d) / (b.d - a.d) : 1;
    keys.push(Math.round(time * 10) / 10, b.c, Math.round(a.n + (b.n - a.n) * f), Math.round(a.w + (b.w - a.w) * f));
  };
  for (let s = 0; s < stops.length; s++) {
    const from = stops[s], to = stops[(s + 1) % stops.length];
    const port = PORTS.findIndex((p) => p.cont === from.c && Math.hypot(p.north - from.north, p.west - from.west) < NEAR);
    calls.push(`[${Math.round(t)}, ${Math.round(t + from.delay)}, ${port + 1}]`);
    at(from.d, t);
    t += from.delay;
    at(from.d, t);
    // A path that ends at the dock it began at has two half waits there and no sailing between them.
    const d = Math.hypot(to.north - from.north, to.west - from.west) < 5 ? 0 : (to.d - from.d + length) % length || length;
    for (let u = STEP; u < legTime(d); u += STEP) at(from.d + covered(d, u), t + u);
    t += legTime(d);
  }
  keys.push(Math.round(t * 10) / 10, keys[1], keys[2], keys[3]);
  console.log(`path ${path}: computed ${t.toFixed(1)}s${KNOWN[path] ? `, server ${KNOWN[path]}s` : ""}`);
  const scale = (KNOWN[path] ?? t) / t;
  for (let i = 0; i < keys.length; i += 4) keys[i] = Math.round(keys[i] * scale * 10) / 10;
  rows.push(`  { path: ${path}, period: ${KNOWN[path] ?? Math.round(t * 10) / 10}, stops: [${calls.join(", ")}], keys: [${keys.join(",")}] },`);
}

writeFileSync(
  new URL("../src/boats-data.ts", import.meta.url),
  `// Generated by tools/boats.ts from TaxiPathNode; regenerate rather than edit.
// keys holds (seconds, continent, north, west) quadruples; stops holds [arrive, leave, port as a 1-based index into PORTS].
export const BOATS: { path: number; period: number; stops: [number, number, number][]; keys: number[] }[] = [
${rows.join("\n")}
];
`,
);
