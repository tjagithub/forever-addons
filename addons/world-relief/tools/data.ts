// Regenerates every src/*-data.ts from files extracted out of the game (see each tool's header for its inputs).
// Usage: bun tools/data.ts [extract dir] [OpenMap addon dir], or set WR_EXTRACT and WR_OPENMAP.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { $ } from "bun";

const dir = process.argv[2] ?? process.env.WR_EXTRACT;
const openMap = process.argv[3] ?? process.env.WR_OPENMAP;
if (!dir || !openMap) {
  console.error("usage: bun tools/data.ts <extract dir> <OpenMap addon dir> (or WR_EXTRACT, WR_OPENMAP)");
  process.exit(2);
}

const NEEDS = ["maps", "adt/world/maps", "obj/world/maps", "m2", "wmo", "wmo-list.txt", "tree-m2-list.txt", "liquidtypes.csv", "TaxiPathNode.db2", "TaxiNodes.db2"];
const missing = NEEDS.filter((f) => !existsSync(join(dir, f)));
if (!existsSync(join(openMap, "Media/Textures/Forever/MapMiniLOD"))) missing.push(`${openMap}/Media/Textures/Forever/MapMiniLOD`);
if (missing.length > 0) {
  console.error(`missing inputs: ${missing.join(", ")}`);
  process.exit(1);
}

// terrain first: the others read its ALPHABET.
const steps: [string, string[]][] = [
  ["terrain", [join(dir, "maps"), join(dir, "adt")]],
  ["climb", [join(dir, "adt")]],
  ["lod", [openMap]],
  ["water", [dir]],
  ["buildings", [dir]],
  ["trees", ["build", dir]],
  ["ports", [dir]],
];
for (const [tool, args] of steps) {
  const t = performance.now();
  await $`bun ${join(import.meta.dir, `${tool}.ts`)} ${args}`.quiet();
  console.log(`${tool}: ${Math.round(performance.now() - t)} ms`);
}
