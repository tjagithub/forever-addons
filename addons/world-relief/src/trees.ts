import { cam, lens, nearness, project, shown, zScale } from "./camera";
import { BG, db } from "./config";
import { park, setSlot, standingSlot } from "./depth";
import { cutAway, GHOST, keyhole } from "./cutaway";
import { fade } from "./render";
import { digit, heightAt, SUB, YARDS_PER_SUB } from "./terrain";
import { TREES } from "./trees-data";

// Big trees as stumps of their trunk at true width: a column from the lowest ground under it, raised by db.trunk
// yards, drawn as a bottom disc and side quad (bark) under a top disc (cut wood).
const MIN_PX = 3;
const NEAR = 0.5;
const REACH = 40;
const DISC = "Interface\\CHARACTERFRAME\\TempPortraitAlphaMask";
const BARK = [0.27, 0.21, 0.24];
const WOOD = [0.62, 0.48, 0.3];

export interface Tree {
  x: number;
  y: number;
  h: number;
  r: number;
  tint: number;
  // Raw ground height at the trunk and the lowest under it, cached; wet is the lakes setting they were read with.
  g?: number;
  low?: number;
  wet?: boolean;
}
interface Sprite {
  base: Texture;
  side: Texture;
  top: Texture;
  slot: number;
  shade: number;
  alpha: number;
  shown: boolean;
}

const tiles: Record<number, Tree[]> = {};
const widest: Record<number, number> = {};
const pool: Sprite[] = [];
let ring: number[][] | undefined;
let canvas: Frame;

export function attachTrees(parent: Frame): void {
  canvas = parent;
}

/** A tile's trees, decoded on first use; height and trunk radius in sub-units. */
function tile(cont: number, col: number, row: number): Tree[] | undefined {
  const key = (cont * 64 + col) * 64 + row;
  let list = tiles[key];
  if (list === undefined) {
    const s = TREES[cont]?.[col * 64 + row];
    if (s === undefined) return undefined;
    list = [];
    let r = 0;
    for (let i = 1; i < s.length; i += 6) {
      const [a, b, c, d, e, g] = string.byte(s, i, i + 5);
      const x = col * SUB + (digit[a] * 90 + digit[b]) / 250;
      const y = row * SUB + (digit[c] * 90 + digit[d]) / 250;
      list.push({ x, y, h: (digit[e] * 4) / YARDS_PER_SUB, r: digit[g] / YARDS_PER_SUB, tint: 0.8 + ((x * 7.13 + y * 3.71) % 1) * 0.4 });
      r = math.max(r, digit[g] / YARDS_PER_SUB);
    }
    tiles[key] = list;
    widest[key] = r;
  }
  return list;
}

/** Tile offsets nearest first, so the cap keeps the trees around the camera. */
export function rings(): number[][] {
  if (ring === undefined) {
    const r: number[][] = [];
    for (let dc = -REACH; dc <= REACH; dc++) for (let dr = -REACH; dr <= REACH; dr++) r.push([dc, dr, dc * dc + dr * dr]);
    table.sort(r, (a, b) => a[2] < b[2]);
    ring = r;
  }
  return ring;
}

function disc(): Texture {
  const tex = canvas.CreateTexture();
  tex.SetTexture(DISC);
  tex.SetPoint("BOTTOMLEFT", canvas, "BOTTOMLEFT", 0, 0);
  tex.SetSize(1, 1);
  return tex;
}

function sprite(i: number): Sprite {
  let s = pool[i];
  if (s === undefined) {
    const side = canvas.CreateTexture();
    side.SetColorTexture(1, 1, 1);
    side.SetPoint("BOTTOMLEFT", canvas, "BOTTOMLEFT", 0, 0);
    side.SetSize(1, 1);
    s = { base: disc(), side, top: disc(), slot: -1, shade: -1, alpha: 1, shown: true };
    pool[i] = s;
  }
  return s;
}

function raw(x: number, y: number): number {
  return heightAt(cam.cont, x, y) ?? 0;
}

function tint(tex: Texture, c: number[], k: number, haze: number): void {
  tex.SetVertexColor(c[0] * k + BG[0] * haze, c[1] * k + BG[1] * haze, c[2] * k + BG[2] * haze);
}

/** Bends the disc texture onto the projected square around a trunk at height z, so it foreshortens like the ground. */
function flat(tex: Texture, x: number, y: number, z: number, r: number): void {
  const [ax, ay] = project(x - r, y - r, z);
  const [bx, by] = project(x + r, y - r, z);
  const [cx, cy] = project(x - r, y + r, z);
  const [dx, dy] = project(x + r, y + r, z);
  tex.SetVertexOffset(1, ax, ay - 1);
  tex.SetVertexOffset(2, cx, cy);
  tex.SetVertexOffset(3, bx - 1, by - 1);
  tex.SetVertexOffset(4, dx - 1, dy);
}

function place(s: Sprite, t: Tree, width: number, height: number): boolean {
  const [f] = lens();
  if (t.g === undefined || t.wet !== db.data.water) {
    t.g = raw(t.x, t.y);
    // The column starts at the lowest ground under it, so on a slope it sinks in rather than floats.
    t.low = math.min(t.g, raw(t.x - t.r, t.y), raw(t.x + t.r, t.y), raw(t.x, t.y - t.r), raw(t.x, t.y + t.r));
    t.wet = db.data.water;
  }
  const k = zScale();
  const zb = shown(t.low ?? t.g) * k;
  const zt = shown(t.g) * k + math.min(t.h, db.data.trunk / YARDS_PER_SUB);
  const [bx, by, bd] = project(t.x, t.y, zb);
  const [tx, ty, td] = project(t.x, t.y, zt);
  if (bd < NEAR || td < NEAR) return false;
  const br = (t.r * f) / bd;
  const tr = (t.r * f) / td;
  if (math.max(br, tr) < MIN_PX) return false;
  if (math.max(bx, tx) + br < 0 || math.min(bx, tx) - br > width || math.max(by, ty) + br < 0 || math.min(by, ty) - br > height) return false;
  const haze = fade(t.x, t.y, 0, (bd + td) / 2);
  if (haze >= 1) return false;
  const [kl, kr] = keyhole();
  const alpha = tx + tr > kl && tx - tr < kr && cutAway(nearness(t.x, t.y), t.r, ty + tr) ? GHOST : 1;
  if (s.alpha !== alpha) {
    s.base.SetAlpha(alpha);
    s.side.SetAlpha(alpha);
    s.top.SetAlpha(alpha);
    s.alpha = alpha;
  }
  const slot = standingSlot(t.x, t.y);
  if (s.slot !== slot) {
    setSlot(s.base, slot);
    setSlot(s.side, slot);
    setSlot(s.top, slot + 1);
    s.slot = slot;
  }
  const key = t.tint * 100 + haze;
  if (s.shade !== key) {
    const k = t.tint * (1 - haze);
    tint(s.base, BARK, k, haze);
    tint(s.side, BARK, k, haze);
    tint(s.top, WOOD, k, haze);
    s.shade = key;
  }
  flat(s.base, t.x, t.y, zb, t.r);
  flat(s.top, t.x, t.y, zt, t.r);
  s.side.SetVertexOffset(1, tx - tr, ty - 1);
  s.side.SetVertexOffset(2, bx - br, by);
  s.side.SetVertexOffset(3, tx + tr - 1, ty - 1);
  s.side.SetVertexOffset(4, bx + br - 1, by);
  return true;
}

let used = 0;

export function beginTrees(): void {
  used = 0;
}

/** Draws one tile's trees, at most room of them; px is pixels per sub-unit at the tile's nearest point. The number drawn. */
export function treesIn(col: number, row: number, width: number, height: number, room: number, px: number): number {
  const list = tile(cam.cont, col, row);
  if (list === undefined || widest[(cam.cont * 64 + col) * 64 + row] * px < MIN_PX) return 0;
  const start = used;
  const min = db.data.treeMin / YARDS_PER_SUB;
  for (const t of list) {
    // Tallest first, so the first tree under the cut-off ends the tile.
    if (used - start >= room || t.h < min) break;
    const s = sprite(used);
    if (!place(s, t, width, height)) continue;
    if (!s.shown) {
      s.base.Show();
      s.side.Show();
      s.top.Show();
      s.shown = true;
    }
    used++;
  }
  return used - start;
}

/** The n trees in the data nearest a point, whatever their height, as [distance, tree] in sub-units. */
export function nearestTrees(cont: number, x: number, y: number, n: number): [number, Tree][] {
  const found: [number, Tree][] = [];
  const col = math.floor(x / SUB);
  const row = math.floor(y / SUB);
  for (let dc = -1; dc <= 1; dc++) {
    for (let dr = -1; dr <= 1; dr++) {
      for (const t of tile(cont, col + dc, row + dr) ?? []) found.push([math.sqrt((t.x - x) ** 2 + (t.y - y) ** 2), t]);
    }
  }
  table.sort(found, (a, b) => a[0] < b[0]);
  while (found.length > n) found.pop();
  return found;
}

/** Hides the trees not drawn since beginTrees. */
export function endTrees(): void {
  for (let i = used; i < pool.length; i++) {
    const s = pool[i];
    if (s.shown) {
      park(s.base);
      park(s.side);
      park(s.top);
      s.slot = -1;
      s.shown = false;
    }
  }
}
