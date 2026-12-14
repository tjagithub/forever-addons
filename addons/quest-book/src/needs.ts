// What a quest asks for, as far as QuestieDB knows; it holds no recipes.
import type { Lib } from "./questie";

const SKILLS: Record<number, string | undefined> = {
  [129]: "First Aid", [164]: "Blacksmithing", [165]: "Leatherworking", [171]: "Alchemy", [182]: "Herbalism",
  [185]: "Cooking", [186]: "Mining", [197]: "Tailoring", [202]: "Engineering", [333]: "Enchanting",
  [356]: "Fishing", [393]: "Skinning",
};
// An objective's items come third, after its creatures and objects.
const ITEMS = 2;

function first(lib: Lib, npcs: number[]): string {
  const name = lib.Npc.name(npcs[0]) ?? "?";
  return npcs.length > 1 ? string.format("%s +%d", name, npcs.length - 1) : name;
}

/** Where an item comes from: vendors, creatures, objects, or else most likely a profession. */
export function origin(lib: Lib, item: number): string {
  const out: string[] = [];
  const vendors = lib.Item.vendors(item) ?? [];
  if (vendors.length > 0) out.push("sold by " + first(lib, vendors));
  const drops = lib.Item.npcDrops(item) ?? [];
  if (drops.length > 0) out.push("drops from " + first(lib, drops));
  if ((lib.Item.objectDrops(item) ?? []).length > 0) out.push("found in the world");
  return out.length > 0 ? out.join(", ") : "not sold or dropped, so likely crafted";
}

/** Tooltip lines: the quest's own wording, the skill it takes and each item with how many you carry. */
export function needs(lib: Lib, quest: number, carried: (this: void, item: number) => number): string[] {
  const out: string[] = [];
  for (const line of lib.Quest.objectivesText(quest) ?? []) out.push(line);
  const skill = lib.Quest.requiredSkill(quest);
  if (skill !== undefined) out.push(string.format("Takes %s %d", SKILLS[skill[0]] ?? "a profession skill", skill[1]));
  const seen: Record<number, boolean> = {};
  const add = (item: number) => {
    const name = lib.Item.name(item);
    if (seen[item] || name === undefined) return;
    seen[item] = true;
    out.push(string.format("%s (you have %d): %s", name, carried(item), origin(lib, item)));
  };
  for (const o of lib.Quest.objectives(quest)?.[ITEMS] ?? []) if (o !== undefined) add(o[0]);
  for (const item of lib.Quest.requiredSourceItems(quest) ?? []) add(item);
  return out;
}
