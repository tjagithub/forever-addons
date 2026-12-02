import { db } from "./config";
import { heightAt, SUB, YARDS_PER_SUB } from "./terrain";

export const PITCH_MAX = 1.35;
export const DIST_MIN = 12;
export const DIST_MAX = 1680;
const FOV = 0.8;

/** Orbit camera around a ground point; x/y in sub-units (x east, y south), heights in yards. zoom eases toward db.zoom. */
export const cam = { cont: 0, x: 32 * SUB, y: 32 * SUB, yaw: 0, zoom: 192, follow: true };

let cy = 1, sy = 0, cp = 1, sp = 0, f = 1, cx = 0, cyScreen = 0, groundZ = 0, scale = 1;

/** Focal length in pixels and the pitch's cosine and sine, from the last prepare. */
export function lens(): LuaMultiReturn<[number, number, number]> {
  return $multi(f, cp, sp);
}

export function zScale(): number {
  return scale;
}

export function setPitch(p: number): void {
  db.data.pitch = math.max(0, math.min(PITCH_MAX, p));
}

export function setDist(d: number): void {
  db.data.zoom = math.max(DIST_MIN, math.min(DIST_MAX, d));
}

/** Moves the zoom toward its target; true while it is still moving. */
export function easeZoom(elapsed: number): boolean {
  const diff = db.data.zoom - cam.zoom;
  if (diff === 0) return false;
  if (math.abs(diff) < db.data.zoom * 0.003) cam.zoom = db.data.zoom;
  else cam.zoom += diff * math.min(1, elapsed * 12);
  return true;
}

export function prepare(width: number, height: number): void {
  cy = math.cos(cam.yaw);
  sy = math.sin(cam.yaw);
  cp = math.cos(db.data.pitch);
  sp = math.sin(db.data.pitch);
  f = height / 2 / math.tan(FOV / 2);
  cx = width / 2;
  cyScreen = height / 2;
  scale = db.data.exag / YARDS_PER_SUB;
  groundZ = shown(heightAt(cam.cont, cam.x, cam.y) ?? 0) * scale;
}

/** Sea floor drawn at sea level unless db.sea is off. */
export function shown(yards: number): number {
  return db.data.sea ? math.max(0, yards) : yards;
}

/** Distance along the view's ground axis; larger is nearer the camera. */
export function nearness(x: number, y: number): number {
  return (x - cam.x) * sy + (y - cam.y) * cy;
}

/** Screen x, y (from the bottom left) and depth of a point; z is already scaled. */
export function project(x: number, y: number, z: number): LuaMultiReturn<[number, number, number]> {
  const dx = x - cam.x;
  const dy = y - cam.y;
  const dz = z - groundZ;
  const rx = dx * cy - dy * sy;
  const ry = dx * sy + dy * cy;
  const vy = ry * cp - dz * sp;
  const depth = cam.zoom - ry * sp - dz * cp;
  return $multi(cx + (f * rx) / depth, cyScreen - (f * vy) / depth, depth);
}

const MARCH = 192;

/** Ground point and height above the target along the view ray of a screen point, t being the depth. */
function along(a: number, b: number, t: number): LuaMultiReturn<[number, number, number]> {
  const ry = (cam.zoom - t) * sp + b * t * cp;
  const rz = (cam.zoom - t) * cp - b * t * sp;
  const rx = a * t;
  return $multi(cam.x + rx * cy + ry * sy, cam.y - rx * sy + ry * cy, rz);
}

/** Height of the ray above the terrain at depth t; negative once it is under the ground. */
function clearance(a: number, b: number, t: number): number {
  const [x, y, rz] = along(a, b, t);
  return rz - (shown(heightAt(cam.cont, x, y) ?? 0) * scale - groundZ);
}

/** The ground point under a screen point (from the bottom left): marches the view ray until it meets the terrain. */
export function unproject(sx: number, sy: number): LuaMultiReturn<[number, number, boolean]> {
  const a = (sx - cx) / f;
  const b = (cyScreen - sy) / f;
  const far = cam.zoom * 8;
  let lo = 0.5;
  if (clearance(a, b, lo) <= 0) return $multi(0, 0, false);
  for (let i = 1; i <= MARCH; i++) {
    // Steps grow with depth, fine near the camera and coarse at the horizon.
    let hi = 0.5 + (far * i * i) / (MARCH * MARCH);
    if (clearance(a, b, hi) <= 0) {
      for (let j = 0; j < 12; j++) {
        const mid = (lo + hi) / 2;
        if (clearance(a, b, mid) > 0) lo = mid;
        else hi = mid;
      }
      const [x, y] = along(a, b, hi);
      return $multi(x, y, true);
    }
    lo = hi;
  }
  return $multi(0, 0, false);
}

/** Moves the target by a screen drag of (mx, my) pixels. */
export function pan(mx: number, my: number): void {
  const s = cam.zoom / f;
  const rx = -mx * s;
  const ry = (my * s) / math.max(cp, 0.35);
  cam.x += rx * cy + ry * sy;
  cam.y += -rx * sy + ry * cy;
  cam.follow = false;
}
