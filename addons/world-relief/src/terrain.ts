import { db } from "./config";
import { ALPHABET, CONTINENTS, OFFSET, SIDE } from "./terrain-data";
import { WATER } from "./water-data";

/** Height samples per tile edge: positions are in sub-units, 32 per 533.33-yard tile. */
export const SUB = SIDE - 1;
export const YARDS_PER_SUB = 1600 / 3 / SUB;
const TILE_YARDS = 1600 / 3;

/** World yards (north, west) to sub-units (x east, y south) on the 64x64 tile grid. */
export function subFromWorld(north: number, west: number): LuaMultiReturn<[number, number]> {
  return $multi((32 - west / TILE_YARDS) * SUB, (32 - north / TILE_YARDS) * SUB);
}

/** Sub-units back to world yards (north, west). */
export function worldFromSub(x: number, y: number): LuaMultiReturn<[number, number]> {
  return $multi((32 - y / SUB) * TILE_YARDS, (32 - x / SUB) * TILE_YARDS);
}

const NEIGHBOURS = [[-1, 0], [0, -1], [-1, -1]];
/** Value of each ALPHABET character code, for decoding generated data. */
export const digit: Record<number, number> = {};
for (let i = 0; i < ALPHABET.length; i++) digit[string.byte(ALPHABET, i + 1)] = i;

/** Reads one height straight from the encoded string; a two-character tile is flat. */
function sample(s: string, x: number, y: number): number {
  const at = s.length === 2 ? 1 : (y * SIDE + x) * 2 + 1;
  const [a, b] = string.byte(s, at, at + 1);
  return digit[a] * 90 + digit[b] - OFFSET;
}

const centres: Record<number, [number, number]> = {};

/** Middle of a continent's tiles in sub-units, for jumping to it. */
export function continentCentre(cont: number): LuaMultiReturn<[number, number]> {
  let c = centres[cont];
  if (c === undefined) {
    let sx = 0;
    let sy = 0;
    let n = 0;
    for (const key in CONTINENTS[cont]?.minimap ?? {}) {
      const k = tonumber(key) ?? 0;
      sx += math.floor(k / 64) + 0.5;
      sy += (k % 64) + 0.5;
      n++;
    }
    c = n > 0 ? [(sx / n) * SUB, (sy / n) * SUB] : [32 * SUB, 32 * SUB];
    centres[cont] = c;
  }
  return $multi(c[0], c[1]);
}

export function minimapTexture(cont: number, col: number, row: number): number | undefined {
  return CONTINENTS[cont]?.minimap[col * 64 + row];
}

/** Ground at a vertex, with the tile key and the vertex within that tile; a missing tile borrows its neighbour's edge. */
function locate(cont: number, gx: number, gy: number): LuaMultiReturn<[number | undefined, number, number, number]> {
  const heights = CONTINENTS[cont]?.heights;
  if (heights === undefined) return $multi(undefined, 0, 0, 0);
  const col = math.floor(gx / SUB);
  const row = math.floor(gy / SUB);
  const lx = gx - col * SUB;
  const ly = gy - row * SUB;
  const own = heights[col * 64 + row];
  if (own !== undefined) return $multi(sample(own, lx, ly), col * 64 + row, lx, ly);
  for (const [dc, dr] of NEIGHBOURS) {
    const x = lx - dc * SUB;
    const y = ly - dr * SUB;
    if (x > SUB || y > SUB) continue;
    const t = heights[(col + dc) * 64 + row + dr];
    if (t !== undefined) return $multi(sample(t, x, y), (col + dc) * 64 + row + dr, x, y);
  }
  return $multi(undefined, 0, 0, 0);
}

/** Height in yards at an integer sub-unit vertex, raised to any water over it. */
export function vertexHeight(cont: number, gx: number, gy: number): number | undefined {
  const [h, key, x, y] = locate(cont, gx, gy);
  return h === undefined ? undefined : wet(h, cont, key, x, y);
}

/** Ground at a vertex, the water surface over it (the ground itself when dry; sea level below 0) and its kind (0 sea or dry). */
export function vertexGround(cont: number, gx: number, gy: number): LuaMultiReturn<[number | undefined, number, number]> {
  const [h, key, x, y] = locate(cont, gx, gy);
  if (h === undefined) return $multi(undefined, 0, 0);
  const w = lakesOf(cont, key)?.[y * SIDE + x];
  if (w !== undefined && w > h) return $multi(h, w, lakeKinds[cont]?.[key]?.[y * SIDE + x] ?? 1);
  return $multi(h, math.max(h, 0), 0);
}

const lakes: Record<number, Record<number, Record<number, number>>> = { 0: {}, 1: {} };
const lakeKinds: Record<number, Record<number, Record<number, number>>> = { 0: {}, 1: {} };

/** Highest inland water level at each tile vertex (y * SIDE + x), decoded from WATER on first use. */
function lakesOf(cont: number, key: number): Record<number, number> | undefined {
  const done = lakes[cont]?.[key];
  if (done !== undefined) return done;
  const s = WATER[cont]?.[key];
  if (s === undefined || lakes[cont] === undefined) return undefined;
  const t: Record<number, number> = {};
  const kinds: Record<number, number> = {};
  for (let i = 1; i <= s.length; i += 7) {
    const [c1, c2, l1, l2, k, xy, wh] = string.byte(s, i, i + 6);
    const c = digit[c1] * 90 + digit[c2];
    const level = (digit[l1] * 90 + digit[l2]) / 2 - 1000;
    const x0 = (c % 16) * 8 + math.floor(digit[xy] / 9);
    const y0 = math.floor(c / 16) * 8 + (digit[xy] % 9);
    const x1 = x0 + math.floor(digit[wh] / 9);
    const y1 = y0 + (digit[wh] % 9);
    for (let vy = math.ceil(y0 / 4); vy <= math.floor(y1 / 4); vy++) {
      for (let vx = math.ceil(x0 / 4); vx <= math.floor(x1 / 4); vx++) {
        const at = vy * SIDE + vx;
        if ((t[at] ?? -math.huge) < level) {
          t[at] = level;
          kinds[at] = digit[k];
        }
      }
    }
  }
  lakes[cont][key] = t;
  lakeKinds[cont][key] = kinds;
  return t;
}

/** Ground raised to the surface of any lake, river or lava pool over it. */
function wet(h: number, cont: number, key: number, x: number, y: number): number {
  if (!db.data.water) return h;
  const w = lakesOf(cont, key)?.[y * SIDE + x];
  return w !== undefined && w > h ? w : h;
}

/** Bilinear height in yards at any sub-unit position, or undefined off the continent. */
export function heightAt(cont: number, x: number, y: number): number | undefined {
  const gx = math.floor(x);
  const gy = math.floor(y);
  const fx = x - gx;
  const fy = y - gy;
  const a = vertexHeight(cont, gx, gy);
  const b = vertexHeight(cont, gx + 1, gy) ?? a;
  const c = vertexHeight(cont, gx, gy + 1) ?? a;
  const d = vertexHeight(cont, gx + 1, gy + 1) ?? b;
  if (a === undefined || b === undefined || c === undefined || d === undefined) return a;
  return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
}
