// Reads doodad (MDDF) placements from an obj0 ADT. Positions become world yards (north, west, up).
import { readFileSync } from "node:fs";

const ORIGIN = 32 * (1600 / 3);
export type Placement = { model: number; uid: number; north: number; west: number; up: number; scale: number };

export type WmoPlacement = { model: number; uid: number; north: number; west: number; up: number; rot: number; lo: number[]; hi: number[]; scale: number };

/** WMO (MODF) placements; lo and hi are the world box as north, west, up. */
export function readWmos(path: string): WmoPlacement[] {
  const b = readFileSync(path);
  const out: WmoPlacement[] = [];
  for (let p = 0; p + 8 <= b.length; ) {
    const id = b.toString("ascii", p, p + 4).split("").reverse().join("");
    const size = b.readUInt32LE(p + 4);
    if (id === "MODF") {
      for (let q = p + 8; q + 64 <= p + 8 + size; q += 64) {
        if (!(b.readUInt16LE(q + 56) & 0x8)) continue;
        const f = (o: number) => b.readFloatLE(q + o);
        out.push({
          model: b.readUInt32LE(q), uid: b.readUInt32LE(q + 4),
          west: ORIGIN - f(8), up: f(12), north: ORIGIN - f(16), rot: f(24),
          lo: [ORIGIN - f(52), ORIGIN - f(44), f(36)], hi: [ORIGIN - f(40), ORIGIN - f(32), f(48)],
          scale: b.readUInt16LE(q + 62) / 1024 || 1,
        });
      }
    }
    p += 8 + size;
  }
  return out;
}

export function readDoodads(path: string): Placement[] {
  const b = readFileSync(path);
  const out: Placement[] = [];
  for (let p = 0; p + 8 <= b.length; ) {
    const id = b.toString("ascii", p, p + 4).split("").reverse().join("");
    const size = b.readUInt32LE(p + 4);
    if (id === "MDDF") {
      for (let q = p + 8; q + 36 <= p + 8 + size; q += 36) {
        // Flag 0x40: the name field is a file data id, which every Forever placement uses.
        if (!(b.readUInt16LE(q + 34) & 0x40)) continue;
        out.push({ model: b.readUInt32LE(q), uid: b.readUInt32LE(q + 4), west: ORIGIN - b.readFloatLE(q + 8), up: b.readFloatLE(q + 12), north: ORIGIN - b.readFloatLE(q + 16), scale: b.readUInt16LE(q + 32) / 1024 });
      }
    }
    p += 8 + size;
  }
  return out;
}
