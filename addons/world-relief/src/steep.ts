import { CLIMB, CLIMB_COMMON, CLIMB_GAPS, CLIMB_MASK_CHARS } from "./climb-data";
import { digit, SUB } from "./terrain";

// Bit of each step direction in a point's mask, indexed [dy + 1][dx + 1]: north is 1, then clockwise to north-west 128.
const BIT = [
  [128, 1, 2],
  [64, 0, 4],
  [32, 16, 8],
];
const decoded: Record<number, Record<number, Record<number, number>>> = { 0: {}, 1: {} };

/** Mask of too-steep climbs out of grid point (gx, gy); 0 where every direction is fine. */
function pointMask(cont: number, gx: number, gy: number): number {
  const col = math.floor(gx / SUB);
  const row = math.floor(gy / SUB);
  const key = col * 64 + row;
  const tiles = decoded[cont];
  if (tiles === undefined) return 0;
  let t = tiles[key];
  if (t === undefined) {
    t = {};
    const s = CLIMB[cont]?.[key] ?? "";
    let i = 0;
    let p = 1;
    while (p <= s.length) {
      const c = digit[string.byte(s, p)];
      if (c < CLIMB_MASK_CHARS) {
        t[i++] = c * 90 + digit[string.byte(s, p + 1)];
        p += 2;
      } else {
        const r = c - CLIMB_MASK_CHARS - CLIMB_COMMON.length;
        if (r < 0) t[i++] = CLIMB_COMMON[c - CLIMB_MASK_CHARS];
        else if (r < CLIMB_GAPS) i += r + 1;
        else for (let n = r - CLIMB_GAPS; n >= 0; n--) t[i++] = 255;
        p++;
      }
    }
    tiles[key] = t;
  }
  return t[(gy - row * SUB) * SUB + gx - col * SUB] ?? 0;
}

/** True when the unit step from grid point (x, y) by (dx, dy) climbs a face too steep to walk up. */
export function climbsSteep(cont: number, x: number, y: number, dx: number, dy: number): boolean {
  const bit = BIT[dy + 1][dx + 1];
  return math.floor(pointMask(cont, x, y) / bit) % 2 === 1;
}
