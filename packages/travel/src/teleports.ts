import type { Graph } from "./route";

const MOONGLADE = 18960;

/** The cast time the tooltip shows, with haste and talents. */
function castSecs(spell: number, fallback: number): number {
  const ms = C_Spell.GetSpellInfo(spell)?.castTime;
  return ms === undefined || issecretvalue(ms) || !(ms > 0) ? fallback : ms / 1000;
}

/** Adds the teleports this character knows, usable from any place on the graph. */
export function addTeleports(g: Graph): void {
  if (C_SpellBook.IsSpellKnown(MOONGLADE)) g.teleport(g.add({ cont: 1, north: 7991.88, west: -2679.84, name: "Moonglade" }), castSecs(MOONGLADE, 8.7));
}
