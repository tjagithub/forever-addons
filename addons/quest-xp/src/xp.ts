import { store } from "@forever/kit/store";

/** XP needed per level, learned from every character that logs in (account-wide). */
export const db = store("QuestXPDB", { need: {} as Record<number, number> });

export interface Totals {
  ready: number;
  all: number;
}

export interface Projection {
  level: number;
  into: number;
  exact: boolean;
  capped: boolean;
}

export const active = (): boolean => !IsXPUserDisabled() && !GameRulesUtil.IsPlayerAtEffectiveMaxLevel();

export const questXP = (questID: number): number => (GetQuestLogRewardXP(questID) as number | undefined) ?? 0;

/** Share of the current level's XP, in percent. */
export const pct = (xp: number): number => (xp / math.max(UnitXPMax("player"), 1)) * 100;

export const pctText = (xp: number): string => {
  const p = pct(xp);
  return p < 10 ? string.format("%.1f%%", p) : string.format("%d%%", math.floor(p + 0.5));
};

export function learn(this: void): void {
  const max = UnitXPMax("player");
  if (max > 0) db.data.need[UnitLevel("player")] = max;
}

// Matches what the quest log lists: no headers, hidden quests or bonus objectives.
export function totals(): Totals {
  let ready = 0;
  let all = 0;
  const [entries] = C_QuestLog.GetNumQuestLogEntries();
  for (let i = 1; i <= entries; i++) {
    const info = C_QuestLog.GetInfo(i);
    if (info && !info.isHeader && !info.isHidden && !info.isTask) {
      const xp = questXP(info.questID);
      all += xp;
      if (C_QuestLog.IsComplete(info.questID)) ready += xp;
    }
  }
  return { ready, all };
}

// Unknown later levels reuse the last known requirement, which makes the result approximate.
export function project(gain: number): Projection {
  const cap: number = GameRulesUtil.GetEffectiveMaxLevelForPlayer();
  let level = UnitLevel("player");
  let xp = UnitXP("player") + gain;
  let need = math.max(UnitXPMax("player"), 1);
  let exact = true;
  while (xp >= need && level < cap) {
    xp -= need;
    level += 1;
    const known = db.data.need[level];
    if (known) need = known;
    else exact = false;
  }
  if (level >= cap) return { level: cap, into: 0, exact, capped: true };
  return { level, into: xp / need, exact, capped: false };
}

/** "24.3", "~24.3" when a later level's XP is guessed, or "70 (max)". */
export function levelText(p: Projection): string {
  if (p.capped) return string.format("%d (max)", p.level);
  return string.format("%s%.1f", p.exact ? "" : "~", math.floor((p.level + p.into) * 10) / 10);
}

export function tooltipLines(tt: GameTooltip, t: Totals): void {
  const line = (label: string, xp: number) =>
    tt.AddDoubleLine(
      label,
      string.format("%s XP (%s)  -> %s", BreakUpLargeNumbers(xp), pctText(xp), levelText(project(xp))),
      1, 0.82, 0, 1, 1, 1,
    );
  line("Ready to turn in", t.ready);
  line("All quests", t.all);
}
