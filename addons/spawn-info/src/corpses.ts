import { events } from "@forever/kit/events";
import { readable } from "@forever/kit/secret";
import { creatureID } from "./creature";
import { killsToGo, tooLong } from "./effort";
import { add, learn } from "./tally";
import { activeQuests, objective, questItems, wantedFrom } from "./wanted";

declare function GetLootSourceInfo(slot: number): LuaMultiReturn<MaybeSecret<string | number>[]>;
declare function GetLootSlotLink(slot: number): MaybeSecret<string> | undefined;
declare function GetLootSlotType(slot: number): number;
declare function GetNumLootItems(): number;

// Seconds after a kill by which the client knows whether the corpse has loot.
const SETTLE = 1.5;

// Corpses by GUID. Only these count when looted, which leaves out pickpocketing; done ones leave out skinning.
let dead: Record<string, boolean> = {};
let done: Record<string, boolean> = {};
let opened: Record<string, boolean> = {};

/** Counts a corpse with the items it held, item ID to name. */
function record(guid: string, held: Record<number, string>): void {
  const creature = creatureID(guid);
  if (creature === undefined || done[guid]) return;
  done[guid] = true;
  const wanted = wantedFrom(creature);
  for (const w of wanted) {
    // Without an objective of its own there is no telling when the item stops dropping.
    if (objective(w.quest, w.name) === undefined) continue;
    const before = tooLong(w.quest);
    add(creature, w.item, held[w.item] !== undefined);
    if (!before && tooLong(w.quest))
      print(string.format("|cffffd100SpawnInfo|r: %s looks like ~%d more kills at your drop rate. Better to abandon it.",
        C_QuestLog.GetTitleForQuestID(w.quest) ?? "A quest", killsToGo(w.quest)));
  }
  for (const [item, name] of pairs(held)) {
    if (wanted.some((w) => w.item === item)) continue;
    for (const quest of activeQuests()) {
      const o = objective(quest, name);
      if (o === undefined || o.finished || o.type !== "item") continue;
      learn(creature, item, quest, questItems(quest).includes(item));
      break;
    }
  }
}

function onLoot(this: void): void {
  const corpses: Record<string, Record<number, string>> = {};
  let complete = true;
  for (let slot = 1; slot <= GetNumLootItems(); slot++) {
    const link = readable(GetLootSlotLink(slot) ?? "", "");
    const [item] = string.match(link, "item:(%d+)");
    const [name] = string.match(link, "%[(.-)%]");
    if (GetLootSlotType(slot) === Enum.LootSlotType.Item && (item === undefined || name === undefined)) complete = false;
    const sources = [...GetLootSourceInfo(slot)];
    for (let i = 0; i < sources.length; i += 2) {
      const guid = sources[i];
      if (issecretvalue(guid) || typeof guid !== "string") continue;
      opened[guid] = true;
      corpses[guid] = corpses[guid] ?? {};
      if (item !== undefined && name !== undefined) corpses[guid][tonumber(item)!] = name;
    }
  }
  // An item the client hasn't loaded yet has no link; LOOT_OPENED comes after LOOT_READY and tries again.
  if (!complete) return;
  for (const [guid, held] of pairs(corpses)) if (dead[guid]) record(guid, held);
}

function died(guid: MaybeSecret<string>): string | undefined {
  if (issecretvalue(guid) || creatureID(guid) === undefined) return undefined;
  dead[guid] = true;
  return guid;
}

export function watchCorpses(): void {
  events
    .on("PLAYER_ENTERING_WORLD", () => {
      dead = {};
      done = {};
      opened = {};
    })
    .on("UNIT_DIED", (guid) => void died(guid))
    .on("PARTY_KILL", (_attacker, target) => {
      const guid = died(target);
      if (guid === undefined) return;
      // An empty corpse never opens a loot window, so ask.
      C_Timer.After(SETTLE, () => {
        const [hasLoot] = CanLootUnit(guid);
        if (hasLoot === false && !opened[guid]) record(guid, {});
      });
    })
    .on("LOOT_READY", onLoot)
    .on("LOOT_OPENED", onLoot);
}
