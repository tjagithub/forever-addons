import { db } from "./config";

// Half-width of the keyhole, as a share of the window height, and how solid cut-away things stay.
const KEYHOLE = 0.12;
export const GHOST = 0.5;
let width = 0;
let height = 0;

export function setScreen(w: number, h: number): void {
  width = w;
  height = h;
}

/** Screen x range of the keyhole: the upright strip through the target the cut-away keeps clear. */
export function keyhole(): LuaMultiReturn<[number, number]> {
  return $multi(width / 2 - height * KEYHOLE, width / 2 + height * KEYHOLE);
}

/** Cut-away: something wholly in front of the target whose top inside the keyhole is above the target on screen. */
export function cutAway(near: number, margin: number, top: number): boolean {
  return db.data.cutaway && near > margin && top > height / 2;
}

/** Highest point of a quad's outline (corners in outline order) between screen x l and r. */
export function stripTop(xs: number[], ys: number[], l: number, r: number): number {
  let top = -math.huge;
  for (let e = 0; e < 4; e++) {
    const x0 = xs[e];
    const y0 = ys[e];
    const x1 = xs[(e + 1) % 4];
    const y1 = ys[(e + 1) % 4];
    const lo = math.max(l, math.min(x0, x1));
    const hi = math.min(r, math.max(x0, x1));
    if (lo > hi) continue;
    const at = (x: number) => (x1 === x0 ? math.max(y0, y1) : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0));
    top = math.max(top, at(lo), at(hi));
  }
  return top;
}
