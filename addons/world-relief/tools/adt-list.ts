// Writes "fileDataID;name" lines for one ADT kind of every tile the WDT MAID chunk names.
// Usage: bun tools/adt-list.ts <maps dir> <out> [root|obj0|obj1]
import { readFileSync, writeFileSync } from "node:fs";

const KINDS: Record<string, [number, string]> = { root: [0, ""], obj0: [4, "_obj0"], obj1: [8, "_obj1"] };
const [dir, out, kind = "root"] = Bun.argv.slice(2);
const [offset, suffix] = KINDS[kind] ?? KINDS.root;
const lines: string[] = [];
for (const map of ["azeroth", "kalimdor"]) {
  const b = readFileSync(`${dir}/${map}/${map}.wdt`);
  let p = 0;
  while (p < b.length) {
    const id = b.toString("ascii", p, p + 4).split("").reverse().join("");
    const size = b.readUInt32LE(p + 4);
    if (id === "MAID") {
      for (let i = 0; i < 4096; i++) {
        const fdid = b.readUInt32LE(p + 8 + i * 32 + offset);
        if (fdid) lines.push(`${fdid};world/maps/${map}/${map}_${i % 64}_${Math.floor(i / 64)}${suffix}.adt`);
      }
    }
    p += 8 + size;
  }
}
writeFileSync(out, lines.join("\n") + "\n");
console.log(lines.length, lines[0]);
