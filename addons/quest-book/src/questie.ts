// Reads QuestieDB while it is installed. Nothing is copied.
import type { Quest, Quests } from "./graph";

type Field<T> = (this: void, id: number) => T | undefined;
export interface Lib {
  Quest: {
    GetAllIds(this: void): number[];
    name: Field<string>;
    questLevel: Field<number>;
    requiredLevel: Field<number>;
    requiredRaces: Field<number>;
    requiredClasses: Field<number>;
    zoneOrSort: Field<number>;
    preQuestGroup: Field<number[]>;
    preQuestSingle: Field<number[]>;
    nextQuestInChain: Field<number>;
    breadcrumbForQuestId: Field<number>;
    objectivesText: Field<string[]>;
    objectives: Field<(([number] | undefined)[] | undefined)[]>;
    requiredSourceItems: Field<number[]>;
    requiredSkill: Field<[number, number]>;
    startedBy: Field<([number[]?] | number[] | undefined)[]>;
    finishedBy: Field<(number[] | undefined)[]>;
  };
  Item: { name: Field<string>; vendors: Field<number[]>; npcDrops: Field<number[]>; objectDrops: Field<number[]> };
  Npc: { name: Field<string>; spawns: Field<LuaTable<number, [number, number][]>> };
}

const CONTRACT = 6;
// Classic's class quest sorts to class IDs; some of those quests carry no class mask.
const CLASS_SORTS: Record<number, number | undefined> = {
  [-61]: 9, [-81]: 1, [-82]: 7, [-141]: 2, [-161]: 8, [-162]: 4, [-261]: 3, [-262]: 5, [-263]: 11,
};

export function library(): Lib | undefined {
  const get = _G["GetLibQuestieDB"] as ((this: void, contract: number, addon: string) => LuaMultiReturn<[Lib | undefined]>) | undefined;
  if (get === undefined) return undefined;
  const [lib] = get(CONTRACT, ADDON_NAME);
  return lib;
}

/** Whether a race or class bitmask includes ID `n`; no mask means everyone. */
export const allows = (mask: number | undefined, n: number): boolean =>
  mask === undefined || mask === 0 || math.floor(mask / 2 ** (n - 1)) % 2 === 1;

/** The quest, or nothing when this character can never take it. */
export function read(lib: Lib, id: number, race: number, cls: number): Quest | undefined {
  const q = lib.Quest;
  if (q.name(id) === undefined || !allows(q.requiredRaces(id), race) || !allows(q.requiredClasses(id), cls)) return undefined;
  const zone = q.zoneOrSort(id) ?? 0;
  const sorted = CLASS_SORTS[zone];
  if (sorted !== undefined && sorted !== cls) return undefined;
  const all: number[] = [];
  // A negative ID marks a variant of the same requirement.
  for (const p of q.preQuestGroup(id) ?? []) all.push(math.abs(p));
  const leads: number[] = [];
  const next = q.nextQuestInChain(id) ?? 0;
  if (next > 0) leads.push(next);
  const target = q.breadcrumbForQuestId(id) ?? 0;
  if (target > 0) leads.push(target);
  return { id, zone, level: q.questLevel(id) ?? 0, minLevel: q.requiredLevel(id) ?? 0, all, any: q.preQuestSingle(id) ?? [], leads };
}

export interface Index { quests: Quests; ids: number[]; total: number; at: number }

export const newIndex = (): Index => ({ quests: {}, ids: [], total: 0, at: 0 });

/** Reads up to `count` more quests; true once all are in. Spread over frames, as there are thousands. */
export function step(lib: Lib, index: Index, race: number, cls: number, count: number): boolean {
  const all = lib.Quest.GetAllIds();
  index.total = all.length;
  const last = math.min(all.length, index.at + count);
  for (let i = index.at; i < last; i++) {
    const quest = read(lib, all[i], race, cls);
    if (quest === undefined) continue;
    index.quests[quest.id] = quest;
    index.ids.push(quest.id);
  }
  index.at = last;
  return last >= all.length;
}
