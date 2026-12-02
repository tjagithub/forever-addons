// Occlusion for terrain drawn front to back: per screen column, the highest ground drawn so far. Seen from
// above, ground that is nearer and reaches higher on screen hides everything behind it.
const COL = 4;
const SIZE = 9;
const horizon: number[] = [];
// Covers wait until the cells tested lie wholly behind them, since cells sort only roughly by distance.
const pend: number[] = [];
let cols = 0;
let head = 0;
let tail = 0;

export function beginOcclusion(width: number): void {
  cols = math.ceil(width / COL);
  for (let i = 0; i < cols; i++) horizon[i] = 0;
  head = 0;
  tail = 0;
}

/** The highest point of a pending quad's outline at screen x. */
function topAt(o: number, x: number): number {
  let top = -math.huge;
  for (let e = 0; e < 4; e++) {
    const i = o + 1 + e * 2;
    const j = o + 1 + ((e + 1) % 4) * 2;
    const x0 = pend[i];
    const x1 = pend[j];
    if ((x >= x0 && x <= x1) || (x >= x1 && x <= x0)) {
      const y = x1 === x0 ? math.max(pend[i + 1], pend[j + 1]) : pend[i + 1] + ((pend[j + 1] - pend[i + 1]) * (x - x0)) / (x1 - x0);
      if (y > top) top = y;
    }
  }
  return top;
}

function apply(o: number): void {
  const minX = math.min(pend[o + 1], pend[o + 3], pend[o + 5], pend[o + 7]);
  const maxX = math.max(pend[o + 1], pend[o + 3], pend[o + 5], pend[o + 7]);
  const c0 = math.max(0, math.ceil(minX / COL));
  const c1 = math.min(cols, math.floor(maxX / COL)) - 1;
  if (c1 < c0) return;
  let left = topAt(o, c0 * COL);
  for (let c = c0; c <= c1; c++) {
    const right = topAt(o, (c + 1) * COL);
    const y = math.min(left, right);
    if (y > horizon[c]) horizon[c] = y;
    left = right;
  }
}

/** True when a cell over screen x0..x1 reaching up to top is under the horizon of all ground wholly nearer. */
export function hidden(x0: number, x1: number, top: number, near: number, reach: number): boolean {
  while (head < tail && pend[head * SIZE] >= near + reach) {
    apply(head * SIZE);
    head++;
  }
  const c1 = math.min(cols - 1, math.floor(x1 / COL));
  for (let c = math.max(0, math.floor(x0 / COL)); c <= c1; c++) if (top > horizon[c]) return false;
  return true;
}

/** Queues a drawn quad (corners in outline order) as cover for cells behind it. */
export function cover(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, dx: number, dy: number, near: number, reach: number): void {
  const o = tail * SIZE;
  pend[o] = near - reach;
  pend[o + 1] = ax;
  pend[o + 2] = ay;
  pend[o + 3] = bx;
  pend[o + 4] = by;
  pend[o + 5] = cx;
  pend[o + 6] = cy;
  pend[o + 7] = dx;
  pend[o + 8] = dy;
  tail++;
}
