import { DROPS, QUEST_ITEMS } from "./drops-data";
import { numbers } from "./packed";
import { dropsFrom, newQuestItems } from "./questie";
import { counted, learnedItems } from "./tally";

export interface Wanted { quest: number; item: number; name: string | undefined; pct: number | undefined }

/** The quest's objective that mentions the item. */
export function objective(quest: number, name: string | undefined): WoW.QuestObjectiveInfo | undefined {
  if (name === undefined) return undefined;
  for (const o of C_QuestLog.GetQuestObjectives(quest) ?? []) {
    const [at] = string.find(o.text ?? "", name, 1, true);
    if (at !== undefined) return o;
  }
  return undefined;
}

/** Whether the quest still needs the item: its own objective decides, else the whole quest (parts of a crafted item). */
export function needs(quest: number, name: string | undefined): boolean {
  const o = objective(quest, name);
  return o === undefined ? !C_QuestLog.IsComplete(quest) : !o.finished;
}

/** An item's name; asking for an uncached one makes the client fetch it, so it is there next time. */
export function itemName(item: number): string | undefined {
  const name = C_Item.GetItemNameByID(item);
  if (name === undefined) C_Item.RequestLoadItemDataByID(item);
  return name;
}

/** Items of a quest that the 1.12 data lacks, from Questie and from your own loot. */
export function extraItems(quest: number): number[] {
  const items = [...newQuestItems(quest)];
  for (const item of learnedItems(quest)) if (!items.includes(item)) items.push(item);
  return items;
}

/** Items of a quest that creatures drop. */
export function questItems(quest: number): number[] {
  const items = numbers((QUEST_ITEMS[quest] as string | undefined) ?? "");
  for (const item of extraItems(quest)) if (!items.includes(item)) items.push(item);
  return items;
}

/** IDs of the quests in the log. */
export function activeQuests(): number[] {
  const out: number[] = [];
  const [entries] = C_QuestLog.GetNumQuestLogEntries();
  for (let i = 1; i <= entries; i++) {
    const info = C_QuestLog.GetInfo(i);
    if (info !== undefined && !info.isHeader) out.push(info.questID);
  }
  return out;
}

/** What a creature drops that a quest in the log still needs, each item once. */
export function wantedFrom(creature: number): Wanted[] {
  const chances: Record<number, number> = {};
  const items: number[] = [];
  const packed = numbers((DROPS[creature] as string | undefined) ?? "");
  for (let i = 0; i < packed.length; i += 2) {
    items.push(packed[i]);
    chances[packed[i]] = packed[i + 1];
  }
  for (const [item] of pairs(counted(creature))) if (!items.includes(item)) items.push(item);
  const out: Wanted[] = [];
  const quests = activeQuests().map((id) => ({ id, items: questItems(id) }));
  for (const q of quests) for (const item of q.items) if (!items.includes(item) && dropsFrom(item, creature)) items.push(item);
  for (const item of items)
    for (const q of quests) {
      if (!q.items.includes(item)) continue;
      const name = itemName(item);
      if (!needs(q.id, name)) continue;
      out.push({ quest: q.id, item, name, pct: chances[item] });
      break;
    }
  return out;
}
