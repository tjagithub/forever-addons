// Regenerates every src/*-data.ts from files extracted out of the game (see each tool's header for its inputs).
// Usage: bun tools/data.ts [extract dir] [OpenMap addon dir] [navbake dir], or set WR_EXTRACT, WR_OPENMAP and WR_NAVBAKE.
// The navbake dir holds TrinityCore mmaps (out<map>/mmaps) and the mask tool built from packages/travel/tools/walk.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { $ } from "bun";

const dir = process.argv[2] ?? process.env.WR_EXTRACT;
const openMap = process.argv[3] ?? process.env.WR_OPENMAP;
const navbake = process.argv[4] ?? process.env.WR_NAVBAKE;
if (!dir || !openMap || !navbake) {
  console.error("usage: bun tools/data.ts <extract dir> <OpenMap addon dir> <navbake dir> (or WR_EXTRACT, WR_OPENMAP, WR_NAVBAKE)");
  process.exit(2);
}

const NEEDS = ["maps", "adt/world/maps", "obj/world/maps", "m2", "wmo", "wmo-list.txt", "tree-m2-list.txt", "liquidtypes.csv", "TaxiPathNode.db2", "TaxiNodes.db2"];
const missing = NEEDS.filter((f) => !existsSync(join(dir, f)));
if (!existsSync(join(openMap, "Media/Textures/Forever/MapMiniLOD"))) missing.push(`${openMap}/Media/Textures/Forever/MapMiniLOD`);
for (const f of ["mask", "out0/mmaps", "out1/mmaps"]) if (!existsSync(join(navbake, f))) missing.push(join(navbake, f));
if (missing.length > 0) {
  console.error(`missing inputs: ${missing.join(", ")}`);
  process.exit(1);
}

// terrain first: the others read its ALPHABET.
const steps: [string, string[]][] = [
  ["terrain", [join(dir, "maps"), join(dir, "adt")]],
  ["climb", [join(dir, "adt"), navbake, dir]],
  ["lod", [openMap]],
  ["water", [dir]],
  ["buildings", [dir]],
  ["trees", ["build", dir]],
  ["ports", [dir]],
  ["boats", [dir]],
];
for (const [tool, args] of steps) {
  const t = performance.now();
  await $`bun ${join(import.meta.dir, `${tool}.ts`)} ${args}`.quiet();
  console.log(`${tool}: ${Math.round(performance.now() - t)} ms`);
}
