// WMO root files: the whole-model box (MOHD) and each group's box and flags (MOGI), in model space with z up.
import { readFileSync } from "node:fs";

export type Group = { flags: number; lo: number[]; hi: number[] };
export type Wmo = { lo: number[]; hi: number[]; groups: Group[] };

export function readWmo(path: string): Wmo {
  const b = readFileSync(path);
  const wmo: Wmo = { lo: [0, 0, 0], hi: [0, 0, 0], groups: [] };
  const v3 = (o: number) => [b.readFloatLE(o), b.readFloatLE(o + 4), b.readFloatLE(o + 8)];
  for (let p = 0; p + 8 <= b.length; ) {
    const id = b.toString("ascii", p, p + 4).split("").reverse().join("");
    const size = b.readUInt32LE(p + 4);
    if (id === "MOHD") {
      wmo.lo = v3(p + 8 + 36);
      wmo.hi = v3(p + 8 + 48);
    } else if (id === "MOGI") {
      for (let q = p + 8; q + 32 <= p + 8 + size; q += 32) wmo.groups.push({ flags: b.readUInt32LE(q), lo: v3(q + 4), hi: v3(q + 16) });
    }
    p += 8 + size;
  }
  return wmo;
}
