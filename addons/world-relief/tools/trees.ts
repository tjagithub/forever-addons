// Big trees from the obj0 ADTs' doodad placements, sized by M2 bounding boxes. Usage: bun tools/trees.ts list <dir>, extract
// <dir>/tree-m2-list.txt with TACTTool -m list -o <dir>/m2, then bun tools/trees.ts build <dir> writes src/trees-data.ts.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALPHABET } from "../src/terrain-data";
import { readDoodads } from "./objects";

const MAPS: Record<string, number> = { azeroth: 0, kalimdor: 1 };
const TILE = 1600 / 3;
const SUB = 32;
const MIN_HEIGHT = 30;
const TREE = /tree|canopy|pine|palm|redwood|oak|willow/i;
const NOT = /stump|log|leaf|leaves|branch|root|fallen|trunk|twig|seed|sapling|stick|plank|lumber/i;

const [mode, dir] = process.argv.slice(2);

/** Median distance from their centre of the model's vertices 15-30% of the way up: the trunk's radius. */
function spread(b: Buffer, base: number, bottom: number, height: number): number {
  const n = b.readUInt32LE(base + 0x3c);
  const off = b.readUInt32LE(base + 0x40) + base;
  const band: number[][] = [];
  for (let i = 0; i < n; i++) {
    const t = (b.readFloatLE(off + i * 48 + 8) - bottom) / height;
    if (t > 0.15 && t < 0.3) band.push([b.readFloatLE(off + i * 48), b.readFloatLE(off + i * 48 + 4)]);
  }
  if (band.length < 8) return Infinity;
  const mx = band.reduce((s, p) => s + p[0], 0) / band.length;
  const my = band.reduce((s, p) => s + p[1], 0) / band.length;
  const d = band.map((p) => Math.hypot(p[0] - mx, p[1] - my)).sort((x, y) => x - y);
  return d[Math.floor(d.length / 2)];
}
const listPath = join(dir, "tree-m2-list.txt");

function placements(each: (cont: number, p: ReturnType<typeof readDoodads>[number]) => void): void {
  for (const [map, cont] of Object.entries(MAPS)) {
    const mapDir = join(dir, "obj/world/maps", map);
    for (const f of readdirSync(mapDir)) for (const p of readDoodads(join(mapDir, f))) each(cont, p);
  }
}

if (mode === "list") {
  const names = new Map<number, string>();
  for (const line of readFileSync(join(dir, "listfile.csv"), "utf8").split("\n")) {
    const i = line.indexOf(";");
    if (i > 0) names.set(+line.slice(0, i), line.slice(i + 1).trim());
  }
  const used = new Set<number>();
  placements((_, p) => used.add(p.model));
  const pick = [...used].filter((m) => {
    const file = names.get(m)?.split("/").pop() ?? "";
    return file.endsWith(".m2") && TREE.test(file) && !NOT.test(file);
  });
  writeFileSync(listPath, pick.map((m) => `${m};${names.get(m)}`).join("\n") + "\n");
  console.log(pick.length, "tree models");
} else if (mode === "build") {
  // From the M2 (MD20) header: height from the bounding box (offset 160), trunk radius from the collision box (188), narrowed
  // to the median spread of the vertices 15-30% up, since giants' collision boxes take in roots and the lower canopy.
  const size = new Map<number, [number, number]>();
  for (const line of readFileSync(listPath, "utf8").trim().split("\n")) {
    const [id, name] = line.split(";");
    const path = join(dir, "m2", name);
    if (!existsSync(path)) continue;
    const b = readFileSync(path);
    const base = b.toString("ascii", 0, 4) === "MD21" ? 8 : 0;
    const o = base + 160;
    const v = [0, 1, 2, 3, 4, 5].map((i) => b.readFloatLE(o + i * 4));
    const c = [0, 1, 3, 4].map((i) => b.readFloatLE(o + 28 + i * 4));
    const height = v[5] - v[2];
    const collision = Math.max(c[2] - c[0], c[3] - c[1]) / 2;
    const trunk = Math.min(collision > 0 ? collision : Infinity, spread(b, base, v[2], height));
    // Canopy pieces (Razorfen's bramble roofs) have no trunk to speak of.
    if (!Number.isFinite(trunk) || trunk > height * 0.3) continue;
    size.set(+id, [height, trunk]);
  }
  const tiles: Record<number, Record<number, [number, string][]>> = { 0: {}, 1: {} };
  const seen = new Set<number>();
  let count = 0;
  const two = (n: number) => ALPHABET[Math.floor(n / 90)] + ALPHABET[n % 90];
  const one = (n: number) => ALPHABET[Math.max(1, Math.min(89, Math.round(n)))];
  placements((cont, p) => {
    const s = size.get(p.model);
    if (s === undefined || s[0] * p.scale < MIN_HEIGHT || seen.has(p.uid)) return;
    seen.add(p.uid);
    const x = (32 - p.west / TILE) * SUB;
    const y = (32 - p.north / TILE) * SUB;
    const col = Math.floor(x / SUB);
    const row = Math.floor(y / SUB);
    const enc = two(Math.floor((x - col * SUB) * 250)) + two(Math.floor((y - row * SUB) * 250)) + one((s[0] * p.scale) / 4) + one(s[1] * p.scale);
    (tiles[cont][col * 64 + row] ??= []).push([s[0] * p.scale, enc]);
    count++;
  });
  const quote = (s: string) => JSON.stringify(s);
  const body = Object.entries(tiles).map(([cont, t]) => {
    const rows = Object.entries(t).map(([k, list]) => `[${k}]:${quote(list.sort((a, b) => b[0] - a[0]).map((e) => e[1]).join(""))}`);
    return `  [${cont}]: {${rows.join(",")}},`;
  });
  const out = new URL("../src/trees-data.ts", import.meta.url).pathname;
  writeFileSync(out, `// Generated by tools/trees.ts. Per continent and tile (col * 64 + row), 6 characters a tree, tallest first:
// x and y in the tile (two digits each, 1/250 sub-unit), then height (4-yard steps) and trunk radius (yards).
export const TREES: Record<number, Record<number, string>> = {
${body.join("\n")}
};
`);
  console.log(count, "trees");
} else console.log("usage: bun tools/trees.ts list|build <extract dir>");
