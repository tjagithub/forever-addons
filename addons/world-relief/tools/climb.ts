// Too-steep steps from the ADT ground mesh: each 4.17-yard square is four triangles meeting at a centre height.
// Each grid point gets 8 bits, one per step to a neighbouring point. Usage: bun tools/climb.ts <dir holding world/maps/*.adt>.
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALPHABET } from "../src/terrain-data";
import { FULL, readAdtMesh } from "./adt";

const DEGREES = 45;
// A run of steep moves may rise this many yards (a small /-\ bump): in a trench north of Rebel Camp (Stranglethorn)
// a bump players walk over needs 3.1, the walls they can't climb 6.8 or more.
const STEP_UP = 3.5;
// A run of steep moves longer than this many squares is blocked even when level (you slide off a face).
const MAX_STEEP_RUN = 2;
const SUB = 32;
const SQ = FULL - 1;
const STRIDE = SQ / SUB;
const STEP = 1600 / 3 / SQ;
const LIMIT = Math.tan((DEGREES * Math.PI) / 180);
// A step is blocked where it runs between two triangles steeper than DEGREES, unless it heads down them at least
// SLIDE (you slide down a face you can't stand on, but can't cross or climb it).
const SLIDE = LIMIT / 2;
// Bit i is DIRS[i], clockwise from north (bit 0) to north-west (bit 7); y runs south.
const DIRS = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
// Triangles of a square, as bits: north (top edge), east, south, west; each fans to the centre.
const N = 1;
const E = 2;
const S = 4;
const W = 8;
// A mask is two characters a, b with a below MASK_CHARS (mask = a * 90 + b); a character c from MASK_CHARS up skips c - MASK_CHARS + 1 points.
const MASK_CHARS = 3;
const MAX_RUN = ALPHABET.length - MASK_CHARS;
const MAPS: Record<string, number> = { azeroth: 0, kalimdor: 1 };
const adtDir = process.argv[2];

/** Steepness (rise per yard) of the plane through three points given as [x, y] in squares and height z. */
function gradient(ax: number, ay: number, az: number, bx: number, by: number, bz: number, cx: number, cy: number, cz: number): number {
  const ux = (bx - ax) * STEP, uy = (by - ay) * STEP, uz = bz - az;
  const vx = (cx - ax) * STEP, vy = (cy - ay) * STEP, vz = cz - az;
  const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
  return Math.hypot(nx, ny) / Math.abs(nz);
}

/** Bits of the too-steep triangles in each square of a tile. */
function steepTriangles(outer: Float32Array, inner: Float32Array): Uint8Array {
  const out = new Uint8Array(SQ * SQ);
  for (let y = 0; y < SQ; y++) {
    for (let x = 0; x < SQ; x++) {
      const a = outer[y * FULL + x], b = outer[y * FULL + x + 1], c = outer[(y + 1) * FULL + x], d = outer[(y + 1) * FULL + x + 1];
      const m = inner[y * SQ + x];
      let bits = 0;
      if (gradient(0, 0, a, 1, 0, b, 0.5, 0.5, m) > LIMIT) bits |= N;
      if (gradient(1, 0, b, 1, 1, d, 0.5, 0.5, m) > LIMIT) bits |= E;
      if (gradient(1, 1, d, 0, 1, c, 0.5, 0.5, m) > LIMIT) bits |= S;
      if (gradient(0, 1, c, 0, 0, a, 0.5, 0.5, m) > LIMIT) bits |= W;
      out[y * SQ + x] = bits;
    }
  }
  return out;
}

const out: string[] = [];
let points = 0;
let chars = 0;
for (const [map, cont] of Object.entries(MAPS)) {
  out.push(`  [${cont}]: {`);
  const md = join(adtDir, "world/maps", map);
  const tiles = new Map<number, { outer: Float32Array; inner: Float32Array; steep: Uint8Array }>();
  for (const f of readdirSync(md)) {
    const m = /_(\d+)_(\d+)\.adt$/.exec(f);
    const mesh = m && readAdtMesh(join(md, f));
    if (m && mesh) tiles.set(+m[1] * 64 + +m[2], { ...mesh, steep: steepTriangles(mesh.outer, mesh.inner) });
  }
  const tileOf = (X: number, Y: number) => tiles.get(Math.floor(X / SQ) * 64 + Math.floor(Y / SQ));
  /** Corner height at global full-detail coordinates. */
  const corner = (X: number, Y: number): number | undefined => {
    const col = Math.min(Math.floor(X / SQ), 63), row = Math.min(Math.floor(Y / SQ), 63);
    return tiles.get(col * 64 + row)?.outer[(Y - row * SQ) * FULL + X - col * SQ];
  };
  const centre = (X: number, Y: number) => tileOf(X, Y)?.inner[(Y % SQ) * SQ + (X % SQ)];
  /** True when triangle bit t of square (X, Y) is too steep; squares off the map are not. */
  const steep = (X: number, Y: number, t: number) => X >= 0 && Y >= 0 && ((tileOf(X, Y)?.steep[(Y % SQ) * SQ + (X % SQ)] ?? 0) & t) !== 0;
  /** Rise of a stretch of run squares between two steep triangles, or undefined when it is not steep or slides down. */
  const blocks = (both: boolean, dz: number | undefined, run: number) => (both && dz !== undefined && dz / (run * STEP) > -SLIDE ? Math.max(0, dz) : undefined);
  const sum = (a: number | undefined, b: number | undefined) => (a === undefined ? b : b === undefined ? a : a + b);
  /** Rise of the one-square move from corner (X, Y) by (dx, dy) over steep ground; undefined when not steep. */
  const stuck = (X: number, Y: number, dx: number, dy: number): number | undefined => {
    const z0 = corner(X, Y), z1 = corner(X + dx, Y + dy);
    if (z0 === undefined || z1 === undefined) return undefined;
    if (dy === 0) {
      const sx = Math.min(X, X + dx);
      return blocks(steep(sx, Y - 1, S) && steep(sx, Y, N), z1 - z0, 1);
    }
    if (dx === 0) {
      const sy = Math.min(Y, Y + dy);
      return blocks(steep(X - 1, sy, E) && steep(X, sy, W), z1 - z0, 1);
    }
    // Diagonals cross one square corner to corner through its centre, between two triangles on each half.
    const sx = Math.min(X, X + dx), sy = Math.min(Y, Y + dy);
    const zm = centre(sx, sy);
    if (zm === undefined) return undefined;
    const half = Math.SQRT1_2;
    const first = dx === dy ? (dx > 0 ? N | W : E | S) : dx > 0 ? S | W : N | E;
    const second = (N | E | S | W) & ~first;
    const pair = (t: number) => (t === (N | W) ? steep(sx, sy, N) && steep(sx, sy, W) : t === (E | S) ? steep(sx, sy, E) && steep(sx, sy, S) : t === (S | W) ? steep(sx, sy, S) && steep(sx, sy, W) : steep(sx, sy, N) && steep(sx, sy, E));
    return sum(blocks(pair(first), zm - z0, half), blocks(pair(second), z1 - zm, half));
  };
  /** True when a run of steep moves within the STRIDE moves from (X, Y) rises over STEP_UP or is too long; a run may begin in the stride before. */
  const climbs = (X: number, Y: number, dx: number, dy: number): boolean => {
    let rise = 0;
    let run = 0;
    for (let s = -STRIDE; s < STRIDE; s++) {
      const r = stuck(X + dx * s, Y + dy * s, dx, dy);
      if (r === undefined) {
        rise = run = 0;
        continue;
      }
      rise += r;
      run++;
      if (s >= 0 && (rise > STEP_UP || run > MAX_STEEP_RUN)) return true;
    }
    return false;
  };
  for (const key of [...tiles.keys()].sort((a, b) => a - b)) {
    const col = Math.floor(key / 64);
    const row = key % 64;
    let s = "";
    let run = 0;
    let any = false;
    const flush = () => {
      if (run > 0) s += ALPHABET[MASK_CHARS + run - 1];
      run = 0;
    };
    for (let ly = 0; ly < SUB; ly++) {
      for (let lx = 0; lx < SUB; lx++) {
        const X = (col * SUB + lx) * STRIDE;
        const Y = (row * SUB + ly) * STRIDE;
        let mask = 0;
        DIRS.forEach(([dx, dy], i) => {
          if (climbs(X, Y, dx, dy)) mask |= 1 << i;
        });
        if (mask === 0) {
          if (++run === MAX_RUN) flush();
          continue;
        }
        flush();
        s += ALPHABET[Math.floor(mask / ALPHABET.length)] + ALPHABET[mask % ALPHABET.length];
        any = true;
        points++;
      }
    }
    if (!any) continue;
    chars += s.length;
    out.push(`    [${key}]: ${JSON.stringify(s)},`);
  }
  out.push("  },");
}
writeFileSync(
  new URL("../src/climb-data.ts", import.meta.url),
  `// Generated by tools/climb.ts from the ADTs' ground mesh; regenerate rather than edit.
// Per tile (col * 64 + row), grid points in row order; see tools/climb.ts for the mask bits and encoding. Tiles with none are left out.
export const CLIMB_DEGREES = ${DEGREES};
export const CLIMB_MASK_CHARS = ${MASK_CHARS};
export const CLIMB: Record<number, Record<number, string>> = {
${out.join("\n")}
};
`,
);
console.log(`${points} points with a steep step, ${chars} characters`);
