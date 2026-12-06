import { nearness } from "./camera";

// Painter's order: BANDS child frames stacked by frame level, each 4 draw layers x 16 sublevels. A depth bucket
// owns three slots: its ground cells, then the things standing on them, then those things' tops.
const LAYERS: DrawLayer[] = ["BACKGROUND", "BORDER", "ARTWORK", "OVERLAY"];
export const BANDS = 24;
const PER_BAND = LAYERS.length * 16;
const BUCKETS = (BANDS * PER_BAND) / 3;
const bands: Frame[] = [];
// Hidden holder for unused pooled textures, so the band frames carry only what is drawn.
let parking: Frame;
// Last slot of each texture: re-parenting and re-layering cost the UI a re-sort, so only changes are applied.
const slots = new LuaTable<TextureBase, number>();

interface Rect {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

let lo = 0;
let range = 0;
let baseK = 1;
let baseX = 0;
let baseY = 0;
let fineK = 1;
let fine: Rect | undefined;

export function attachBands(parent: Frame): void {
  for (let i = 0; i < BANDS; i++) {
    const band = CreateFrame("Frame", undefined, parent);
    band.SetAllPoints(parent);
    band.SetFrameLevel((parent.GetFrameLevel() as number) + 1 + i);
    bands.push(band);
  }
  parking = CreateFrame("Frame", undefined, parent);
  parking.Hide();
}

/** Hides a pooled texture and moves it off the bands; its next setSlot puts it back. */
export function park(t: TextureBase): void {
  t.Hide();
  if (slots.get(t) === undefined) return;
  t.SetParent(parking);
  slots.delete(t);
}

/** The grid of the current draw: nearness spread over the window, coarse cells, and the finer zone region. */
export function setGrid(low: number, spread: number, k: number, ox: number, oy: number, region: Rect | undefined, kz: number): void {
  lo = low;
  range = spread;
  baseK = k;
  baseX = ox;
  baseY = oy;
  fine = region;
  fineK = kz;
}

/** Depth bucket of a ground point, 0 (far) to BUCKETS - 1 (near). */
export function bucketAt(x: number, y: number): number {
  const near = range > 0 ? (nearness(x, y) - lo) / range : 0;
  return math.max(0, math.min(BUCKETS - 1, math.floor(near * BUCKETS)));
}

/** Moves a texture to a slot: its band frame, layer and sublevel. */
export function setSlot(t: TextureBase, slot: number): void {
  if (slots.get(t) === slot) return;
  slots.set(t, slot);
  const within = slot % PER_BAND;
  t.SetParent(bands[math.floor(slot / PER_BAND)]);
  t.SetDrawLayer(LAYERS[math.floor(within / 16)], (within % 16) - 8);
}

/** Slot for something standing at a ground point: just above the cell under it. */
export function standingSlot(x: number, y: number): number {
  const r = fine;
  const inFine = r !== undefined && x >= r.x0 && x < r.x1 && y >= r.y0 && y < r.y1;
  const k = inFine ? fineK : baseK;
  const ox = inFine ? r.x0 : baseX;
  const oy = inFine ? r.y0 : baseY;
  return bucketAt(ox + math.floor((x - ox) / k) * k + k / 2, oy + math.floor((y - oy) / k) * k + k / 2) * 3 + 1;
}
