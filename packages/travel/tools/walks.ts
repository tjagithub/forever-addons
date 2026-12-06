// Generates src/walks.ts: walking yards between flight masters and docks, from navmeshes baked from the client.
// Usage: bun tools/walks.ts <DB2 extract dir> <bake dir>; the bake dir holds out<map>/mmaps and the walk binary (tools/walk).
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { $ } from "bun";
import { BOATS, NODES } from "../src/data";

const EXT = process.env.DB2_EXTENSION ?? "/Volumes/dock/repos/tools/duckdb-db2/build/release/wow_db2.duckdb_extension";
const DEFS = process.env.WOWDBDEFS ?? "/Volumes/dock/repos/lib-docs/libs/wowdev/WoWDBDefs@master/definitions/";
const [dir, bake] = process.argv.slice(2);
const db2 = (name: string) => `read_db2('${join(dir, name + ".db2")}', dbd := '${DEFS}${name}.dbd')`;
async function query<T>(sql: string): Promise<T[]> {
  const out = await $`duckdb -unsigned -json -c ${`LOAD '${EXT}'; ${sql}`}`.text();
  return out.trim() === "" ? [] : JSON.parse(out);
}

/** Mesa Elevators (TransportAnimation: 10 s ride, a car leaves each landing every 15 s): landing pairs, 7.5 s mean wait plus the ride.
 *  Cars from VMaNGOS gameobjects: Thunder Bluff 4170/4171 and 47296/47297, Great Lift and Freewind Post 11898/11899. */
const LIFT = 17.5;
/** One character per cell: walk yards are the straight line (at least MIN_LINE) times STEP^(level - OFFSET). */
const ALPHABET = Array.from({ length: 91 }, (_, i) => String.fromCharCode(35 + i)).filter((c) => c !== "\\").join("");
const STEP = 1.03, OFFSET = 8, MIN_LINE = 20, NO_WAY = 89, SHARES = 21;
const LINKS: Record<number, [number, number, number, number, number, number, number][]> = {
  1: [
    [-1028.0, -28.4, 69.0, -1028.0, -28.4, 140.5, LIFT],
    [-1037.3, -49.2, 69.0, -1037.3, -49.2, 140.5, LIFT],
    [-1286.2, 189.7, 68.6, -1286.2, 189.7, 130.1, LIFT],
    [-1308.4, 185.3, 68.6, -1308.4, 185.3, 130.1, LIFT],
    [-4665.4, -1827.7, 85.4, -4665.4, -1827.7, -43.9, LIFT],
    [-4670.8, -1849.6, -44.1, -4670.8, -1849.6, 85.4, LIFT],
    [-5399.2, -2504.6, 89.0, -5399.2, -2504.6, -40.3, LIFT],
    [-5382.5, -2489.4, -40.5, -5382.5, -2489.4, 89.0, LIFT],
  ],
};

const taxi = await query<{ id: number; x: number; y: number; z: number }>(`SELECT ID id, Pos_0 x, Pos_1 y, Pos_2 z FROM ${db2("TaxiNodes")}`);
const stops = await query<{ c: number; x: number; y: number; z: number }>(
  `SELECT ContinentID c, Loc_0 x, Loc_1 y, Loc_2 z FROM ${db2("TaxiPathNode")} WHERE Delay > 0`,
);
const height = new Map(taxi.map((t) => [t.id, t.z]));
/** The ship stop nearest a dock, for its height. */
function dockZ(c: number, x: number, y: number): number {
  let best = stops[0];
  for (const s of stops) if (s.c === c && Math.hypot(s.x - x, s.y - y) < Math.hypot(best.x - x, best.y - y)) best = s;
  return best.z;
}

const out: string[] = [];
for (const cont of [0, 1]) {
  const lines: string[] = [];
  for (const [id, n] of Object.entries(NODES)) if (n[0] === cont) lines.push(`t${id},${n[1]},${n[2]},${height.get(Number(id))}`);
  BOATS.forEach((b, i) => {
    if (b[0] === cont) lines.push(`d${i}a,${b[1]},${b[2]},${dockZ(cont, b[1], b[2])}`);
    if (b[3] === cont) lines.push(`d${i}b,${b[4]},${b[5]},${dockZ(cont, b[4], b[5])}`);
  });
  for (const l of LINKS[cont] ?? []) lines.push("link," + l.join(","));
  const csv = await $`${join(bake, "walk")} ${join(bake, `out${cont}`, "mmaps")} ${cont} < ${new Response(lines.join("\n") + "\n")}`.text();
  const rows = csv.trim().split("\n").slice(1).map((l) => l.split(","));
  const keys = lines.filter((l) => !l.startsWith("link")).map((l) => l.split(",")[0]);
  const at = new Map(keys.map((k, i) => [k, i]));
  const pos = (k: string) => (k[0] === "t" ? NODES[Number(k.slice(1))].slice(1, 3) : k.endsWith("a") ? BOATS[Number(k.slice(1, -1))].slice(1, 3) : BOATS[Number(k.slice(1, -1))].slice(4, 6)) as number[];
  const far = new Set<string>();
  const n = keys.length, run = new Array(n * n).fill(ALPHABET[0]), swim = new Array(n * n).fill(ALPHABET[0]), errs: number[] = [];
  for (const [a, b, , r, s, secs, snapA] of rows) {
    const i = at.get(a)! * n + at.get(b)!;
    if (Number(snapA) > 30) far.add(`${a} ${snapA} yd`);
    if (Number(r) < 0) {
      run[i] = ALPHABET[NO_WAY];
      continue;
    }
    const [p, q] = [pos(a), pos(b)], line = Math.max(Math.hypot(p[0] - q[0], p[1] - q[1]), MIN_LINE);
    const total = Math.max(Number(r) + Number(s), 1), lifts = Math.round(Number(secs) / LIFT);
    const k = Math.min(NO_WAY - 1, Math.max(0, Math.round(Math.log(total / line) / Math.log(STEP)) + OFFSET));
    const f = Math.round(SHARES * Math.sqrt(Number(s) / total));
    run[i] = ALPHABET[k];
    swim[i] = ALPHABET[lifts * (SHARES + 1) + f];
    const back = line * STEP ** (k - OFFSET), sw = back * (f / SHARES) ** 2;
    errs.push(Math.abs((back - sw) / 7 + sw / 4.72 - (Number(r) / 7 + Number(s) / 4.72)));
  }
  errs.sort((x, y) => x - y);
  if (far.size > 0) console.warn(`continent ${cont}: snapped far: ${[...far].join(", ")}`);
  console.log(`continent ${cont}: ${n} places, ${run.filter((c) => c === ALPHABET[NO_WAY]).length} pairs with no way on foot; rounding off by ${errs[errs.length >> 1].toFixed(1)} s median, ${errs[errs.length - 1].toFixed(1)} s worst`);
  out.push(`  [${cont}]: {\n    keys: ${JSON.stringify(keys)},\n    run: ${JSON.stringify(run.join(""))},\n    swim: ${JSON.stringify(swim.join(""))},\n  }`);
}

writeFileSync(
  new URL("../src/walks.ts", import.meta.url).pathname,
  `// Generated by tools/walks.ts from navmeshes baked from the client; regenerate rather than edit.
// One ALPHABET character per cell, row-major from row to column. Run level k: walk yards = straight line * STEP^(k - OFFSET),
// NO_WAY when there is none; swim level v: lifts ridden * (SHARES + 1) + SHARES * sqrt(share of the yards swum).
export const ALPHABET = ${JSON.stringify(ALPHABET)};
export const STEP = ${STEP}, OFFSET = ${OFFSET}, MIN_LINE = ${MIN_LINE}, NO_WAY = ${NO_WAY}, SHARES = ${SHARES}, LIFT = ${LIFT};
/** keys: "t" flight master ID, "d" boat index with dock a or b. */
export const WALKS: Record<number, { keys: string[]; run: string; swim: string }> = {
${out.join(",\n")},
};
`,
);
