// Reads full-detail heights from a root ADT: 16x16 MCNK chunks of 9x9 outer vertices -> 129x129 per tile.
import { readFileSync } from "node:fs";

export const FULL = 129;

function* walk(buf: Buffer, start = 0, end = buf.length): Generator<[string, number, number]> {
  for (let pos = start; pos + 8 <= end; ) {
    const id = buf.toString("ascii", pos, pos + 4).split("").reverse().join("");
    const size = buf.readUInt32LE(pos + 4);
    yield [id, pos + 8, size];
    pos += 8 + size;
  }
}

/** Row-major heights in yards (row runs south, column east), or undefined when chunks are missing. */
export function readAdt(path: string): Float32Array | undefined {
  return readAdtMesh(path)?.outer;
}

/** Corner heights (FULL x FULL) and each square's centre height ((FULL - 1) squared): the game's triangle fan. */
export function readAdtMesh(path: string): { outer: Float32Array; inner: Float32Array } | undefined {
  const buf = readFileSync(path);
  const out = new Float32Array(FULL * FULL).fill(Number.NaN);
  const inner = new Float32Array((FULL - 1) * (FULL - 1)).fill(Number.NaN);
  let seen = 0;
  for (const [id, at, size] of walk(buf)) {
    if (id !== "MCNK") continue;
    const ix = buf.readUInt32LE(at + 4);
    const iy = buf.readUInt32LE(at + 8);
    const base = buf.readFloatLE(at + 0x68 + 8);
    for (const [sub, sat] of walk(buf, at + 128, at + size)) {
      if (sub !== "MCVT") continue;
      // MCVT interleaves 9 outer and 8 inner values per row.
      for (let r = 0; r < 9; r++)
        for (let c = 0; c < 9; c++) out[(iy * 8 + r) * FULL + ix * 8 + c] = base + buf.readFloatLE(sat + (r * 17 + c) * 4);
      for (let r = 0; r < 8; r++)
        for (let c = 0; c < 8; c++) inner[(iy * 8 + r) * (FULL - 1) + ix * 8 + c] = base + buf.readFloatLE(sat + (r * 17 + 9 + c) * 4);
      seen++;
    }
  }
  return seen === 256 ? { outer: out, inner } : undefined;
}
