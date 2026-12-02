import { BUILDINGS } from "./buildings-data";
import { cam, nearness, project, shown, zScale } from "./camera";
import { BG, db } from "./config";
import { cutAway, GHOST, keyhole } from "./cutaway";
import { park, setSlot, standingSlot } from "./depth";
import { fade } from "./render";
import { digit, heightAt, SUB, YARDS_PER_SUB } from "./terrain";

// Buildings as see-through black card boxes, one per WMO group: the walls facing the camera and a flat roof, standing on
// the lowest ground under them and rising to the group's true top.
const ALPHA = 0.8;
const NEAR = 0.5;
const MIN_PX = 4;
// Footprints drawn at this fraction of their true size, so close-packed buildings read as separate boxes.
const FOOTPRINT = 0.75;
const WALL = [0.1, 0.1, 0.11];
const ROOF = [0.2, 0.2, 0.22];
const LIGHT = 1 / math.sqrt(2);

interface Box {
  x: number[];
  y: number[];
  cx: number;
  cy: number;
  r: number;
  bottom: number;
  top: number;
  tint: number;
  // Raw lowest and highest ground under the box, cached; wet is the lakes setting they were read with.
  lo?: number;
  hi?: number;
  wet?: boolean;
}
interface Shape {
  faces: Texture[];
  on: boolean[];
}

const tiles: Record<number, Box[]> = {};
const biggest: Record<number, number> = {};
const pool: Shape[] = [];
let canvas: Frame;
const sx: number[] = [];
const sy: number[] = [];
// The drawn terrain window: west, east, north and south edges in sub-units.
let edge = [0, 0, 0, 0];

export function attachBuildings(parent: Frame): void {
  canvas = parent;
}

function two(a: number, b: number): number {
  return digit[a] * 90 + digit[b];
}

/** A tile's boxes, decoded on first use: corners clockwise on the map, in sub-units; heights in yards. */
function tile(cont: number, col: number, row: number): Box[] | undefined {
  const key = (cont * 64 + col) * 64 + row;
  let list = tiles[key];
  if (list === undefined) {
    const s = BUILDINGS[cont]?.[col * 64 + row];
    if (s === undefined) return undefined;
    list = [];
    let big = 0;
    for (let i = 1; i < s.length; i += 11) {
      const [a, b, c, d, e, f, g, h, j, k, l] = string.byte(s, i, i + 10);
      const cx = col * SUB + two(a, b) / 250;
      const cy = row * SUB + two(c, d) / 250;
      const ha = (digit[e] * FOOTPRINT) / YARDS_PER_SUB;
      const hb = (digit[f] * FOOTPRINT) / YARDS_PER_SUB;
      const t = math.rad(digit[g] * 2);
      const ux = math.cos(t) * ha;
      const uy = math.sin(t) * ha;
      const vx = -math.sin(t) * hb;
      const vy = math.cos(t) * hb;
      list.push({
        x: [cx - ux - vx, cx + ux - vx, cx + ux + vx, cx - ux + vx],
        y: [cy - uy - vy, cy + uy - vy, cy + uy + vy, cy - uy + vy],
        cx,
        cy,
        r: math.sqrt(ha * ha + hb * hb),
        bottom: two(h, j) - 1000,
        top: two(k, l) - 1000,
        tint: 0.85 + ((cx * 5.17 + cy * 2.93) % 1) * 0.3,
      });
      big = math.max(big, 2 * math.sqrt(ha * ha + hb * hb), (two(k, l) - two(h, j)) / YARDS_PER_SUB);
    }
    tiles[key] = list;
    biggest[key] = big;
  }
  return list;
}

function face(): Texture {
  const t = canvas.CreateTexture();
  t.SetColorTexture(1, 1, 1);
  t.SetPoint("BOTTOMLEFT", canvas, "BOTTOMLEFT", 0, 0);
  t.SetSize(1, 1);
  return t;
}

function shape(i: number): Shape {
  let s = pool[i];
  if (s === undefined) {
    s = { faces: [face(), face(), face()], on: [true, true, true] };
    pool[i] = s;
  }
  return s;
}

/** Bends a texture onto a screen quad given upper-left, upper-right, lower-right, lower-left; false when it faces away. */
function quad(t: Texture, ul: number, ur: number, lr: number, ll: number): boolean {
  if ((sx[lr] - sx[ul]) * (sy[ur] - sy[ll]) - (sy[lr] - sy[ul]) * (sx[ur] - sx[ll]) < 0) return false;
  t.SetVertexOffset(1, sx[ul], sy[ul] - 1);
  t.SetVertexOffset(2, sx[ll], sy[ll]);
  t.SetVertexOffset(3, sx[ur] - 1, sy[ur] - 1);
  t.SetVertexOffset(4, sx[lr] - 1, sy[lr]);
  return true;
}

function paint(t: Texture, c: number[], k: number, haze: number, alpha: number): void {
  t.SetVertexColor(c[0] * k * (1 - haze) + BG[0] * haze, c[1] * k * (1 - haze) + BG[1] * haze, c[2] * k * (1 - haze) + BG[2] * haze, alpha);
}

/** Lays out one box; the number of faces it drew, 0 when it is out of sight, underground or too small. */
function place(s: Shape, b: Box, width: number, height: number): number {
  for (let i = 0; i < 4; i++) if (b.x[i] < edge[0] || b.x[i] > edge[1] || b.y[i] < edge[2] || b.y[i] > edge[3]) return 0;
  if (b.lo === undefined || b.wet !== db.data.water) {
    let l = heightAt(cam.cont, b.cx, b.cy) ?? 0;
    let h = l;
    for (let i = 0; i < 4; i++) {
      const g = heightAt(cam.cont, b.x[i], b.y[i]) ?? 0;
      l = math.min(l, g);
      h = math.max(h, g);
    }
    b.lo = l;
    b.hi = h;
    b.wet = db.data.water;
  }
  const lo = shown(b.lo);
  const hi = shown(b.hi ?? b.lo);
  let near = -math.huge;
  let front = 0;
  for (let i = 0; i < 4; i++) {
    const n = nearness(b.x[i], b.y[i]);
    if (n > near) {
      near = n;
      front = i;
    }
  }
  if (b.top <= hi) return 0;
  const base = math.max(lo, b.bottom);
  const z0 = base * zScale();
  const z1 = z0 + (b.top - base) / YARDS_PER_SUB;
  let x0 = math.huge;
  let x1 = -math.huge;
  let y0 = math.huge;
  let y1 = -math.huge;
  let depth = 0;
  for (let i = 0; i < 8; i++) {
    const [x, y, d] = project(b.x[i % 4], b.y[i % 4], i < 4 ? z0 : z1);
    if (d < NEAR) return 0;
    sx[i] = x;
    sy[i] = y;
    depth += d / 8;
    x0 = math.min(x0, x);
    x1 = math.max(x1, x);
    y0 = math.min(y0, y);
    y1 = math.max(y1, y);
  }
  if (x1 < 0 || x0 > width || y1 < 0 || y0 > height || math.max(x1 - x0, y1 - y0) < MIN_PX) return 0;
  const haze = fade(b.cx, b.cy, 0, depth);
  if (haze >= 1) return 0;
  const [kl, kr] = keyhole();
  const ghost = x1 > kl && x0 < kr && cutAway(nearness(b.cx, b.cy), b.r, y1);
  const alpha = ALPHA * (ghost ? GHOST : 1);
  const slot = standingSlot(b.x[front], b.y[front]);
  let used = 0;
  for (let i = 0; i < 4 && used < 2; i++) {
    const j = (i + 1) % 4;
    const t = s.faces[used];
    if (!quad(t, j + 4, i + 4, i, j)) continue;
    const nx = (b.x[i] + b.x[j]) / 2 - b.cx;
    const ny = (b.y[i] + b.y[j]) / 2 - b.cy;
    const lit = -(nx + ny) * LIGHT / math.max(1e-6, math.sqrt(nx * nx + ny * ny));
    paint(t, WALL, b.tint * (0.72 + 0.22 * lit), haze, alpha);
    setSlot(t, slot);
    used++;
  }
  for (let i = used; i < 2; i++) visible(s, i, false);
  const roof = s.faces[2];
  const hasRoof = quad(roof, 4, 5, 6, 7);
  if (hasRoof) {
    paint(roof, ROOF, b.tint, haze, alpha);
    setSlot(roof, slot + 1);
  }
  visible(s, 2, hasRoof);
  for (let i = 0; i < used; i++) visible(s, i, true);
  return used + 1;
}

/** Shows or hides one face, touching the texture only on a change. */
function visible(s: Shape, i: number, on: boolean): void {
  if (s.on[i] === on) return;
  s.on[i] = on;
  if (on) s.faces[i].Show();
  else s.faces[i].Hide();
}

let drawn = 0;

/** Starts a draw inside the terrain window (west, east, north, south edges in sub-units). */
export function beginBuildings(x0: number, x1: number, y0: number, y1: number): void {
  drawn = 0;
  edge = [x0, x1, y0, y1];
}

/** Draws one tile's boxes, at most room of them; px is pixels per sub-unit at the tile's nearest point. The number drawn. */
export function buildingsIn(col: number, row: number, width: number, height: number, room: number, px: number): number {
  const list = tile(cam.cont, col, row);
  if (list === undefined || biggest[(cam.cont * 64 + col) * 64 + row] * px < MIN_PX) return 0;
  const start = drawn;
  for (const b of list) {
    if (drawn - start >= room) break;
    if (place(shape(drawn), b, width, height) > 0) drawn++;
  }
  return drawn - start;
}

/** Hides the boxes not drawn since beginBuildings. */
export function endBuildings(): void {
  for (let i = drawn; i < pool.length; i++) {
    const s = pool[i];
    if (s.on[0] || s.on[1] || s.on[2]) {
      for (const t of s.faces) park(t);
      s.on = [false, false, false];
    }
  }
}
