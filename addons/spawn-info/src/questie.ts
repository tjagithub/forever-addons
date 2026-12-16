// Reads Questie's database while it is installed, for the quests that 1.12 data can't know. Nothing is copied.
interface Lib {
  RequireContract(this: void, version: number): LuaMultiReturn<[boolean, string | undefined]>;
  Quest: { objectives(this: void, quest: number): (([number] | undefined)[] | undefined)[] | undefined };
  Item: { npcDrops(this: void, item: number): number[] | undefined };
  Npc: { name(this: void, npc: number): string | undefined };
}

const CONTRACT = 4;
// Quests of 1.12 end below this ID.
const NEW_QUEST = 20000;
// An objective's items come third, after its creatures and objects.
const ITEMS = 2;
// Dropped by more kinds of creature than this, an item is a world drop.
const MANY = 60;
const TOP = 3;

let lib: Lib | undefined;
function questie(): Lib | undefined {
  if (lib !== undefined) return lib;
  const found = _G["LibQuestieDB"] as Lib | undefined;
  if (found === undefined || !found.RequireContract(CONTRACT)[0]) return undefined;
  return (lib = found);
}

interface Source { mobs: Record<number, boolean>; text: string }
const sources: Record<number, Source | undefined> = {};
const questItems: Record<number, number[] | undefined> = {};

/** "Redridge Brute, Mystic, Trapper +2": a first word shared with the name before is left out. */
export function shorten(names: string[]): string {
  let text = "";
  let last: string | undefined;
  for (let i = 0; i < math.min(names.length, TOP); i++) {
    const [first, rest] = string.match(names[i], "^(%S+) (.+)$");
    text += (i === 0 ? "" : ", ") + (first !== undefined && first === last ? rest : names[i]);
    last = first;
  }
  return names.length > TOP ? string.format("%s +%d", text, names.length - TOP) : text;
}

function source(item: number): Source | undefined {
  const db = questie();
  if (db === undefined) return undefined;
  const known = sources[item];
  if (known !== undefined) return known;
  const mobs: Record<number, boolean> = {};
  const names: string[] = [];
  const ids = db.Item.npcDrops(item) ?? [];
  if (ids.length <= MANY)
    for (const id of ids) {
      const name = db.Npc.name(id);
      if (name === undefined) continue;
      mobs[id] = true;
      if (!names.includes(name)) names.push(name);
    }
  return (sources[item] = { mobs, text: shorten(names) });
}

/** The creatures that drop an item, or nothing when Questie doesn't know any. */
export function droppers(item: number): string | undefined {
  const text = source(item)?.text;
  return text === "" ? undefined : text;
}

export const dropsFrom = (item: number, creature: number): boolean => source(item)?.mobs[creature] === true;

/** Items a Forever quest wants that creatures drop. */
export function newQuestItems(quest: number): number[] {
  const db = questie();
  if (db === undefined || quest < NEW_QUEST) return [];
  const known = questItems[quest];
  if (known !== undefined) return known;
  const out: number[] = [];
  for (const o of db.Quest.objectives(quest)?.[ITEMS] ?? []) if (o !== undefined && droppers(o[0]) !== undefined) out.push(o[0]);
  return (questItems[quest] = out);
}
