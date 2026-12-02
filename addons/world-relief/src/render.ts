import { cam, lens, nearness, prepare, project, shown, zScale } from "./camera";
import { BG, db } from "./config";
import { attachBands, bucketAt, park, setGrid, setSlot } from "./depth";
import { MAX_CELL, shade, textureFor } from "./look";
import { cutAway, GHOST, keyhole, setScreen, stripTop } from "./cutaway";
import { beginOcclusion, cover, hidden } from "./occlude";
import { vertexHeight } from "./terrain";
import { zone } from "./zone";

// Each grid cell is one texture bent into a projected quad with SetVertexOffset, ordered by ./depth.
const NEAR = 0.5;
// Smallest zone cell worth drawing, in pixels at the view centre: finer cells only add textures you cannot see.
const MIN_CELL_PX = 8;
interface Cell {
  tex: Texture;
  file: number | string;
  u: number;
  v: number;
  size: number;
  bucket: number;
  shade: number;
  alpha: number;
  shown: boolean;
}
interface Rect {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
interface Grid {
  ox: number;
  oy: number;
  n: number;
  k: number;
  sx: number[];
  sy: number[];
  depth: number[];
  hz: number[];
}

const pool: Cell[] = [];
const base: Grid = { ox: 0, oy: 0, n: 0, k: 1, sx: [], sy: [], depth: [], hz: [] };
const fine: Grid = { ox: 0, oy: 0, n: 0, k: 1, sx: [], sy: [], depth: [], hz: [] };
let canvas: Frame;
let active = 0;
let used = 0;
let width = 0;
let height = 0;
let scale = 1;
let midX = 0;
let midY = 0;
let half = 1;

let zoneStep: number | undefined;

/** Sub-units per cell inside the player's zone on the last draw, or undefined when it had no finer mesh. */
export function zoneDetail(): number | undefined {
  return zoneStep;
}

export function attach(parent: Frame): void {
  canvas = parent;
  attachBands(parent);
}

function cell(i: number): Cell {
  let c = pool[i];
  if (c === undefined) {
    const tex = canvas.CreateTexture(undefined, "ARTWORK");
    tex.SetPoint("BOTTOMLEFT", canvas, "BOTTOMLEFT", 0, 0);
    tex.SetSize(1, 1);
    c = { tex, file: 0, u: -1, v: -1, size: 0, bucket: -1, shade: -1, alpha: 1, shown: true };
    pool[i] = c;
  }
  return c;
}

/** Sub-units per cell and cells from the centre: finer near the ground, up to 4x4 tiles a cell far out. */
function grid(dist: number): LuaMultiReturn<[number, number]> {
  const reach = db.data.reach;
  let k = 1;
  while (k < MAX_CELL && reach * k < dist * 1.6) k *= 2;
  return $multi(k, k < MAX_CELL ? reach : math.min(math.ceil((reach * 5) / 3), math.ceil((dist * 1.6) / k)));
}

function z(gx: number, gy: number): number {
  const h = vertexHeight(cam.cont, gx, gy);
  return h === undefined ? 0 : shown(h) * scale;
}

/** Height on a seam: fine vertices on the region's border follow the coarse edge so no cracks open. */
function seamZ(gx: number, gy: number, seam: Rect | undefined, step: number): number {
  if (seam !== undefined) {
    if ((gx === seam.x0 || gx === seam.x1) && gy % step !== 0) {
      const a = gy - (gy % step);
      const t = (gy - a) / step;
      return z(gx, a) * (1 - t) + z(gx, a + step) * t;
    }
    if ((gy === seam.y0 || gy === seam.y1) && gx % step !== 0) {
      const a = gx - (gx % step);
      const t = (gx - a) / step;
      return z(a, gy) * (1 - t) + z(a + step, gy) * t;
    }
  }
  return z(gx, gy);
}

function fill(g: Grid, ox: number, oy: number, cols: number, rows: number, k: number, seam?: Rect, step = 1): void {
  g.ox = ox;
  g.oy = oy;
  g.n = cols + 1;
  g.k = k;
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const gx = ox + i * k;
      const gy = oy + j * k;
      const h = seamZ(gx, gy, seam, step);
      const [x, y, d] = project(gx, gy, h);
      const idx = j * g.n + i;
      g.sx[idx] = x;
      g.sy[idx] = y;
      g.depth[idx] = d;
      g.hz[idx] = h;
    }
  }
}

/** How far a cell fades into the background: haze with distance, then a soft edge at the window's rim. */
export function fade(gx: number, gy: number, k: number, depth: number): number {
  let h = math.min(0.6, math.max(0, (depth / cam.zoom - 1.3) * 0.4));
  const rim = math.max(math.abs(gx + k / 2 - midX), math.abs(gy + k / 2 - midY)) / half;
  if (rim > 0.8) h = math.max(h, math.min(1, (rim - 0.8) / 0.2));
  return math.floor(h * 20) / 20;
}


const QX: number[] = [];
const QY: number[] = [];

// Cells that pass the cheap tests, queued to draw front to back.
let queued = 0;
const qGrid: Grid[] = [];
const qA: number[] = [];
const qNear: number[] = [];
const qGhost: boolean[] = [];

function cells(g: Grid, cols: number, rows: number, skip?: Rect): void {
  const { sx, sy, depth, k, n } = g;
  const [kl, kr] = keyhole();
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const gx = g.ox + i * k;
      const gy = g.oy + j * k;
      if (skip !== undefined && gx >= skip.x0 && gx < skip.x1 && gy >= skip.y0 && gy < skip.y1) continue;
      const a = j * n + i;
      const b = a + n;
      const c = a + 1;
      const d = b + 1;
      if (depth[a] < NEAR || depth[b] < NEAR || depth[c] < NEAR || depth[d] < NEAR) continue;
      // Backface cull: a slope facing away projects with its corners wound the other way round.
      if ((sx[d] - sx[a]) * (sy[c] - sy[b]) - (sy[d] - sy[a]) * (sx[c] - sx[b]) < 0) continue;
      if (math.max(sx[a], sx[b], sx[c], sx[d]) < 0 || math.min(sx[a], sx[b], sx[c], sx[d]) > width) continue;
      const top = math.max(sy[a], sy[b], sy[c], sy[d]);
      if (top < 0 || math.min(sy[a], sy[b], sy[c], sy[d]) > height) continue;
      const near = nearness(gx + k / 2, gy + k / 2);
      let ghost = false;
      if (db.data.cutaway) {
        const qx = QX;
        const qy = QY;
        qx[0] = sx[a]; qx[1] = sx[c]; qx[2] = sx[d]; qx[3] = sx[b];
        qy[0] = sy[a]; qy[1] = sy[c]; qy[2] = sy[d]; qy[3] = sy[b];
        ghost = cutAway(near, k * 0.75, stripTop(qx, qy, kl, kr));
      }
      qGrid[queued] = g;
      qA[queued] = a;
      qNear[queued] = near;
      qGhost[queued] = ghost;
      queued++;
    }
  }
}

function emit(g: Grid, a: number, near: number, ghost: boolean): void {
  const { sx, sy, depth, k, n } = g;
  const i = a % n;
  const gx = g.ox + i * k;
  const gy = g.oy + ((a - i) / n) * k;
  const b = a + n;
  const c = a + 1;
  const d = b + 1;
  const reach = k * 0.75;
  if (hidden(math.min(sx[a], sx[b], sx[c], sx[d]), math.max(sx[a], sx[b], sx[c], sx[d]), math.max(sy[a], sy[b], sy[c], sy[d]), near, reach)) return;
  const [file, u, v, size] = textureFor(gx, gy, k);
  if (file === undefined) return;
  if (!ghost) cover(sx[a], sy[a], sx[c], sy[c], sx[d], sy[d], sx[b], sy[b], near, reach);
  const cl = cell(used++);
  const t = cl.tex;
  if (cl.file !== file) {
    t.SetTexture(file);
    cl.file = file;
  }
  if (cl.u !== u || cl.v !== v || cl.size !== size) {
    t.SetTexCoord(u, u + size, v, v + size);
    cl.u = u;
    cl.v = v;
    cl.size = size;
  }
  const bucket = bucketAt(gx + k / 2, gy + k / 2);
  if (cl.bucket !== bucket) {
    setSlot(t, bucket * 3);
    cl.bucket = bucket;
  }
  const s = shade(g.hz, a, b, c, d, k);
  const h = fade(gx, gy, k, (depth[a] + depth[d]) / 2);
  const key = s * 1000 + h;
  if (cl.shade !== key) {
    t.SetVertexColor(s * (1 - h) + BG[0] * h, s * (1 - h) + BG[1] * h, s * (1 - h) + BG[2] * h);
    cl.shade = key;
  }
  const alpha = ghost ? GHOST : 1;
  if (cl.alpha !== alpha) {
    t.SetAlpha(alpha);
    cl.alpha = alpha;
  }
  t.SetVertexOffset(1, sx[a], sy[a] - 1);
  t.SetVertexOffset(2, sx[b], sy[b]);
  t.SetVertexOffset(3, sx[c] - 1, sy[c] - 1);
  t.SetVertexOffset(4, sx[d] - 1, sy[d]);
  if (!cl.shown) {
    t.Show();
    cl.shown = true;
  }
}

/** Centre and half-width of the last drawn window, in sub-units. */
export function view(): LuaMultiReturn<[number, number, number]> {
  return $multi(midX, midY, half);
}

/** The player's zone clipped to the view window, snapped to the coarse grid, with its finer step. */
function zoneRegion(ox: number, oy: number, span: number, k: number): LuaMultiReturn<[Rect | undefined, number]> {
  if (!zone.known || zone.cont !== cam.cont) return $multi(undefined, k);
  const r = {
    x0: math.max(ox, math.floor(zone.x0 / k) * k),
    y0: math.max(oy, math.floor(zone.y0 / k) * k),
    x1: math.min(ox + span, math.ceil(zone.x1 / k) * k),
    y1: math.min(oy + span, math.ceil(zone.y1 / k) * k),
  };
  if (r.x1 <= r.x0 || r.y1 <= r.y0) return $multi(undefined, k);
  const [f] = lens();
  const px = f / cam.zoom;
  let kz = k;
  while (kz > 1 && (kz / 2) * px >= MIN_CELL_PX && ((r.x1 - r.x0) / (kz / 2)) * ((r.y1 - r.y0) / (kz / 2)) <= db.data.detail) kz /= 2;
  return $multi(kz < k ? r : undefined, kz);
}

export function draw(w: number, h: number): number {
  width = w;
  height = h;
  setScreen(w, h);
  prepare(w, h);
  scale = zScale();
  const [k, R] = grid(cam.zoom);
  const ox = math.floor(cam.x / k) * k - R * k;
  const oy = math.floor(cam.y / k) * k - R * k;
  const span = 2 * R * k;
  midX = ox + R * k;
  midY = oy + R * k;
  half = R * k;
  fill(base, ox, oy, 2 * R, 2 * R, k);

  const n1 = nearness(ox, oy);
  const n2 = nearness(ox + span, oy);
  const n3 = nearness(ox, oy + span);
  const n4 = nearness(ox + span, oy + span);
  const lo = math.min(n1, n2, n3, n4);

  used = 0;
  queued = 0;
  const [region, kz] = zoneRegion(ox, oy, span, k);
  setGrid(lo, math.max(n1, n2, n3, n4) - lo, k, ox, oy, region, kz);
  cells(base, 2 * R, 2 * R, region);
  zoneStep = undefined;
  if (region !== undefined) {
    const cols = (region.x1 - region.x0) / kz;
    const rows = (region.y1 - region.y0) / kz;
    fill(fine, region.x0, region.y0, cols, rows, kz, region, k);
    cells(fine, cols, rows);
    zoneStep = kz;
  }
  const order: number[] = [];
  for (let i = 0; i < queued; i++) order[i] = i;
  table.sort(order, (p, q) => qNear[p] > qNear[q]);
  beginOcclusion(w);
  for (const i of order) emit(qGrid[i], qA[i], qNear[i], qGhost[i]);
  for (let i = used; i < active; i++) {
    const cl = pool[i];
    if (cl.shown) {
      park(cl.tex);
      cl.bucket = -1;
      cl.shown = false;
    }
  }
  active = used;
  return used;
}
