import { continentZones, mapToWorld } from "../map";

export { decorateTitles } from "./titles";

/** A world position: continent, north, west. */
export interface QuestSpot { cont: number; north: number; west: number }

export interface Projection { level: number; into: number; exact: boolean; capped: boolean }

export const questXP = (questID: number): number => (GetQuestLogRewardXP(questID) as number | undefined) ?? 0;

/** Share of the current level's XP, in percent. */
export const xpPct = (xp: number): number => (xp / math.max(UnitXPMax("player"), 1)) * 100;

export const pctText = (xp: number): string => {
  const p = xpPct(xp);
  return p < 10 ? string.format("%.1f%%", p) : string.format("%d%%", math.floor(p + 0.5));
};

/** The level after gaining xp; need holds the XP of later levels when known, else the result is approximate. */
export function project(gain: number, need: Record<number, number> = {}): Projection {
  const cap: number = GameRulesUtil.GetEffectiveMaxLevelForPlayer();
  let level = UnitLevel("player");
  let xp = UnitXP("player") + gain;
  let step = math.max(UnitXPMax("player"), 1);
  let exact = true;
  while (xp >= step && level < cap) {
    xp -= step;
    level += 1;
    const known = need[level];
    if (known) step = known;
    else exact = false;
  }
  if (level >= cap) return { level: cap, into: 0, exact, capped: true };
  return { level, into: xp / step, exact, capped: false };
}

/** "24.3", "~24.3" when a later level's XP is guessed, or "70 (max)". */
export function levelText(p: Projection): string {
  if (p.capped) return string.format("%d (max)", p.level);
  return string.format("%s%.1f", p.exact ? "" : "~", math.floor((p.level + p.into) * 10) / 10);
}

/** Completed quests in the log, quest ID to title; ids in skip are left out. */
export function completedQuests(skip: Record<number, boolean> = {}): Record<number, string> {
  const out: Record<number, string> = {};
  const [count] = C_QuestLog.GetNumQuestLogEntries();
  for (let i = 1; i <= count; i++) {
    const info = C_QuestLog.GetInfo(i);
    if (info === undefined || info.isHeader || info.isHidden) continue;
    const id = info.questID;
    if (!skip[id] && (C_QuestLog.ReadyForTurnIn?.(id) || C_QuestLog.IsComplete(id))) out[id] = info.title;
  }
  return out;
}

/** Where each quest is handed in: the world map's turn-in markers, else the quest's next waypoint. */
export function turnInSpots(quests: Record<number, unknown>): Record<number, QuestSpot> {
  const out: Record<number, QuestSpot> = {};
  for (const cont of [0, 1])
    for (const zone of continentZones(cont))
      for (const poi of C_QuestLog.GetQuestsOnMap(zone) ?? []) {
        if (quests[poi.questID] === undefined || out[poi.questID] !== undefined || poi.isQuestStart) continue;
        const [i, north, west] = mapToWorld(zone, poi.x, poi.y);
        if (i !== undefined) out[poi.questID] = { cont: i, north, west };
      }
  for (const [id] of pairs(quests)) {
    if (out[id] !== undefined) continue;
    const [mapID, x, y] = C_QuestLog.GetNextWaypoint(id);
    if (mapID === undefined || x === undefined || y === undefined) continue;
    const [i, north, west] = mapToWorld(mapID, x, y);
    if (i !== undefined) out[id] = { cont: i, north, west };
  }
  return out;
}
