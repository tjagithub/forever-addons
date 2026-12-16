// Blocked steps between grid points, and links across bridges, read from a TrinityCore navmesh by packages/travel/tools/walk/
// mask.cpp. Usage: bun tools/climb.ts <adt dir> <navbake dir holding mask and out<map>/mmaps> <dir holding listfile.csv, obj/>.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { $ } from "bun";
import { ALPHABET } from "../src/terrain-data";
import { FULL, readAdt } from "./adt";
import { readDoodads, readWmos } from "./objects";

const SUB = 32;
const STRIDE = (FULL - 1) / SUB;
// A mask is two characters a, b with a below MASK_CHARS (mask = a * 90 + b), or one of the next COMMON characters for
// the most used masks. The next GAPS characters are runs of 1..GAPS open points, and the rest runs of fully blocked ones.
const MASK_CHARS = 3;
const COMMON = 40;
const GAPS = 40;
const WALLS = ALPHABET.length - MASK_CHARS - COMMON - GAPS;
const FULL_MASK = 255;
const MAPS: Record<string, number> = { azeroth: 0, kalimdor: 1 };
// Bit i of a mask is the step to DIRS[i], clockwise from north; y runs south.
const DIRS = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
const BRIDGE = /bridge|brodge/i;
const at = (gx: number, gy: number) => gx * 65536 + gy;
const [adtDir, navDir, objDir] = process.argv.slice(2);
if (!adtDir || !navDir || !objDir) {
  console.error("usage: bun tools/climb.ts <adt dir> <navbake dir> <listfile and obj dir>");
  process.exit(2);
}
const names = new Map<number, string>();
for (const line of readFileSync(join(objDir, "listfile.csv"), "utf8").split("\n")) {
  const i = line.indexOf(";");
  if (i > 0) names.set(+line.slice(0, i), line.slice(i + 1).trim());
}

/** Where the bridge models (M2 or WMO) on a map are placed, as north,west lines. */
function bridges(map: string): string {
  const md = join(objDir, "obj/world/maps", map);
  const out = new Set<string>();
  for (const f of readdirSync(md))
    for (const p of [...readDoodads(join(md, f)), ...readWmos(join(md, f))])
      if (BRIDGE.test(names.get(p.model)?.split("/").pop() ?? "")) out.add(`${p.north.toFixed(1)},${p.west.toFixed(1)}`);
  return [...out].join("\n") + "\n";
}

const found: { cont: number; keys: number[]; masks: Map<number, number>; links: number[] }[] = [];
for (const [map, cont] of Object.entries(MAPS)) {
  const md = join(adtDir, "world/maps", map);
  const lines: string[] = [];
  const keys: number[] = [];
  const grid = new Set<number>();
  for (const f of readdirSync(md)) {
    const m = /_(\d+)_(\d+)\.adt$/.exec(f);
    const h = m && readAdt(join(md, f));
    if (!m || !h) continue;
    const col = +m[1], row = +m[2];
    keys.push(col * 64 + row);
    for (let ly = 0; ly < SUB; ly++)
      for (let lx = 0; lx < SUB; lx++) {
        const z = h[ly * STRIDE * FULL + lx * STRIDE];
        if (Number.isNaN(z)) continue;
        lines.push(`${col * SUB + lx},${row * SUB + ly},${z.toFixed(2)}`);
        grid.add(at(col * SUB + lx, row * SUB + ly));
      }
  }
  const input = join(navDir, `climb${cont}.csv`);
  writeFileSync(input, lines.join("\n") + "\n");
  const spans = join(navDir, `bridges${cont}.csv`);
  writeFileSync(spans, bridges(map));
  const masks = new Map<number, number>();
  const links: number[] = [];
  const res = await $`${join(navDir, "mask")} ${join(navDir, `out${cont}`, "mmaps")} ${cont} ${spans} < ${input}`.text();
  for (const l of res.split("\n")) {
    if (l.startsWith("L,")) links.push(...l.slice(2).split(",").map(Number));
    const [gx, gy, mask] = l.split(",").map(Number);
    if (mask) masks.set(at(gx, gy), mask);
  }
  // A point no neighbour can step into is never stood on, bar where a search starts, so its mask is left out.
  const shut: number[] = [];
  for (const key of masks.keys()) {
    const gx = Math.floor(key / 65536), gy = key % 65536;
    const entered = DIRS.some(([dx, dy], i) => grid.has(at(gx - dx, gy - dy)) && ((masks.get(at(gx - dx, gy - dy)) ?? 0) & (1 << i)) === 0);
    if (!entered) shut.push(key);
  }
  for (const key of shut) masks.delete(key);
  found.push({ cont, keys: keys.sort((a, b) => a - b), masks, links });
}

const uses = new Map<number, number>();
for (const { masks } of found) for (const m of masks.values()) if (m !== FULL_MASK) uses.set(m, (uses.get(m) ?? 0) + 1);
const common = [...uses].sort((a, b) => b[1] - a[1]).slice(0, COMMON).map(([m]) => m);
const commonChar = new Map(common.map((m, i) => [m, ALPHABET[MASK_CHARS + i]]));
const out: string[] = [];
let points = 0;
let chars = 0;
for (const { cont, keys, masks } of found) {
  out.push(`  [${cont}]: {`);
  for (const key of keys) {
    const col = Math.floor(key / 64);
    const row = key % 64;
    let s = "";
    let run = 0;
    let runOf = 0;
    let any = false;
    const flush = () => {
      if (run > 0) s += ALPHABET[MASK_CHARS + COMMON + (runOf === 0 ? 0 : GAPS) + run - 1];
      run = 0;
    };
    for (let ly = 0; ly < SUB; ly++) {
      for (let lx = 0; lx < SUB; lx++) {
        const mask = masks.get(at(col * SUB + lx, row * SUB + ly)) ?? 0;
        if (mask === 0 || mask === FULL_MASK) {
          if (run > 0 && runOf !== mask) flush();
          runOf = mask;
          any ||= mask !== 0;
          if (++run === (mask === 0 ? GAPS : WALLS)) flush();
          continue;
        }
        flush();
        s += commonChar.get(mask) ?? ALPHABET[Math.floor(mask / ALPHABET.length)] + ALPHABET[mask % ALPHABET.length];
        any = true;
        points++;
      }
    }
    flush();
    if (!any) continue;
    chars += s.length;
    out.push(`    [${key}]: ${JSON.stringify(s)},`);
  }
  out.push("  },");
}
writeFileSync(
  new URL("../src/climb-data.ts", import.meta.url),
  `// Generated by tools/climb.ts from the navmesh; regenerate rather than edit.
// Per tile (col * 64 + row), grid points in row order; bit i of a mask blocks the step to direction i, clockwise from north.
export const CLIMB_MASK_CHARS = ${MASK_CHARS};
export const CLIMB_COMMON = ${JSON.stringify(common)};
export const CLIMB_GAPS = ${GAPS};
export const CLIMB: Record<number, Record<number, string>> = {
${out.join("\n")}
};
// Per continent, ax, ay, bx, by for each one-way link across a bridge between grid points the steps can't join.
export const CLIMB_LINKS: Record<number, number[]> = {
${found.map(({ cont, links }) => `  [${cont}]: [${links.join(",")}],`).join("\n")}
};
`,
);
console.log(`${points} points with a blocked step, ${chars} characters, ${found.map((f) => f.links.length / 4).join(" + ")} bridge links`);
