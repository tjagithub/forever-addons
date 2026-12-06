import { levelText, pctText, project as projectWith, questXP } from "@forever/kit/quest";
import { store } from "@forever/kit/store";

export { levelText, pctText, questXP };

/** XP needed per level, learned from every character that logs in (account-wide). */
export const db = store("QuestXPDB", { need: {} as Record<number, number> });

export interface Totals {
  ready: number;
  all: number;
}

export const active = (): boolean => !IsXPUserDisabled() && !GameRulesUtil.IsPlayerAtEffectiveMaxLevel();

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

/** The level after gaining xp, using the per-level XP learned across characters. */
export const project = (gain: number) => projectWith(gain, db.data.need);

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
