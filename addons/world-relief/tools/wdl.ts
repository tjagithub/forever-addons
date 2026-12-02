// Reads a continent's WDL (low-detail terrain) and prints tile coverage and height stats.
// Usage: bun tools/wdl.ts <file.wdl>
import { readFileSync } from "node:fs";

export const TILE = 64;
export const OUTER = 17;

/** Per tile index (row * 64 + col), the 17x17 outer heights in yards. */
export function readWdl(path: string): Map<number, Int16Array> {
  const buf = readFileSync(path);
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const tiles = new Map<number, Int16Array>();
  let pos = 0;
  let offsets: Uint32Array | undefined;
  while (pos + 8 <= buf.length) {
    const id = buf.toString("ascii", pos, pos + 4).split("").reverse().join("");
    const size = view.getUint32(pos + 4, true);
    if (id === "MAOF") offsets = new Uint32Array(buf.buffer.slice(buf.byteOffset + pos + 8, buf.byteOffset + pos + 8 + size));
    pos += 8 + size;
  }
  if (!offsets) throw new Error("no MAOF chunk in " + path);
  offsets.forEach((off, index) => {
    if (off === 0) return;
    const id = buf.toString("ascii", off, off + 4).split("").reverse().join("");
    if (id !== "MARE") throw new Error(`tile ${index}: expected MARE at ${off}, got ${id}`);
    const h = new Int16Array(OUTER * OUTER);
    for (let i = 0; i < h.length; i++) h[i] = view.getInt16(off + 8 + i * 2, true);
    tiles.set(index, h);
  });
  return tiles;
}

if (import.meta.main) {
  const tiles = readWdl(process.argv[2]);
  let lo = Infinity, hi = -Infinity;
  for (const h of tiles.values()) for (const v of h) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  console.log(JSON.stringify({ tiles: tiles.size, lo, hi, keys: [...tiles.keys()] }));
}
