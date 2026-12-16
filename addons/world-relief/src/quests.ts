import { db } from "./config";
import { continentZones } from "@forever/kit/map";
import { mapToSub } from "./zone";

export const enum Kind {
  Offer = 0,
  Active = 1,
  Done = 2,
}

export interface Quest {
  id: number;
  kind: Kind;
  x: number;
  y: number;
  name?: string;
  line?: string;
}

/** Quests on the continent in view: "!" to pick up, "?" in your log (yellow when ready to hand in). */
export const quests: Quest[] = [];

const PER_FRAME = 2;
const SAME_FLOOR = Enum.QuestLineFloorLocation.Same;
let shownCont = -1;
let dirty = true;
let wait = 0;
let reading: number[] | undefined;
let at = 0;
let found: Quest[] = [];
let offers: Quest[] = [];
let seen: Record<string, true> = {};
let inLog: Record<number, true> = {};

interface QuestieIcon {
  data?: { Type: string; Id: number; Name?: string; QuestData?: { name?: string } };
  x: number;
  y: number;
  UiMapID: number;
  miniMapIcon: boolean;
  hidden?: boolean;
}

function questieMap(): { questIdFrames?: LuaTable<number, LuaTable<string, string>> } | undefined {
  return _G["QuestieLoader"]?._modules?.QuestieMap;
}

// Hook only what never yields: a hooked function can't, and Questie's UnloadQuestFrames does, mid-unload.

/** Redraws whenever Questie redraws its icons, if Questie is loaded. */
export function hookQuestie(): void {
  const map = questieMap();
  if (map === undefined || map.questIdFrames === undefined) return;
  hooksecurefunc(map, "DrawWorldIcon", questsChanged);
  const pool = _G["QuestieLoader"]?._modules?.QuestieFramePool;
  if (pool?.UnloadFrame !== undefined) hooksecurefunc(pool, "UnloadFrame", questsChanged);
}

// Questie works out every quest you can pick up from QuestieDB and draws a "!" at each giver; the game's own
// quest-line API only knows quests in a line. These are Questie's world map icons, minus the ones it hides.
function readQuestie(cont: number): Record<number, true> {
  const ids: Record<number, true> = {};
  const frames = questieMap()?.questIdFrames;
  if (frames === undefined) return ids;
  for (const [, names] of pairs(frames)) {
    for (const [, name] of pairs(names)) {
      const f: QuestieIcon | undefined = _G[name];
      const d = f?.data;
      if (f === undefined || d === undefined || f.miniMapIcon || f.hidden || d.Type !== "available") continue;
      const [c, x, y] = mapToSub(f.UiMapID, f.x / 100, f.y / 100);
      if (c !== cont) continue;
      ids[d.Id] = true;
      offers.push({ id: d.Id, kind: Kind.Offer, x, y, name: d.QuestData?.name, line: d.Name });
    }
  }
  return ids;
}

/** Rereads the quests half a second after a change, then again every half second while changes keep coming. */
export function questsChanged(): void {
  if (!dirty) wait = 0.5;
  dirty = true;
}

function readZone(mapID: number, cont: number): void {
  C_QuestLine.RequestQuestLinesForMap(mapID);
  for (const q of C_QuestLog.GetQuestsOnMap(mapID) ?? []) {
    if (q.isMapIndicatorQuest) continue;
    const [c, x, y] = mapToSub(mapID, q.x, q.y);
    const key = `${q.questID}:${math.floor(x)}:${math.floor(y)}`;
    if (c !== cont || seen[key]) continue;
    seen[key] = true;
    inLog[q.questID] = true;
    found.push({ id: q.questID, kind: C_QuestLog.IsComplete(q.questID) ? Kind.Done : Kind.Active, x, y });
  }
  for (const q of C_QuestLine.GetAvailableQuestLines(mapID) ?? []) {
    if (q.isHidden || q.inProgress || seen[q.questID] || (q.floorLocation !== undefined && q.floorLocation !== SAME_FLOOR)) continue;
    const [c, x, y] = mapToSub(mapID, q.x, q.y);
    if (c !== cont) continue;
    seen[q.questID] = true;
    offers.push({ id: q.questID, kind: Kind.Offer, x, y, name: q.questName, line: q.questLineName });
  }
}

/** Reads a few zones a frame; true when a new set of quests is ready to place. */
export function questsTick(elapsed: number, cont: number): boolean {
  if (!db.data.quests) {
    reading = undefined;
    shownCont = -1;
    if (quests.length === 0) return false;
    while (quests.length > 0) quests.pop();
    return true;
  }
  if (cont !== shownCont) {
    shownCont = cont;
    dirty = true;
    wait = 0;
    reading = undefined;
  }
  if (reading === undefined) {
    wait -= elapsed;
    if (!dirty || wait > 0) return false;
    dirty = false;
    reading = continentZones(cont);
    at = 0;
    found = [];
    offers = [];
    seen = {};
    inLog = {};
  }
  for (let n = 0; n < PER_FRAME && at < reading.length; n++) readZone(reading[at++], cont);
  if (at < reading.length) return false;
  reading = undefined;
  const game = offers;
  offers = [];
  const fromQuestie = readQuestie(cont);
  for (const q of game) if (!fromQuestie[q.id]) offers.push(q);
  while (quests.length > 0) quests.pop();
  for (const q of offers) if (!inLog[q.id]) quests.push(q);
  for (const q of found) quests.push(q);
  return true;
}
