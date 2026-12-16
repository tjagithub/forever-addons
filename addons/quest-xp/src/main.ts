import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { hookBars, setTotals as paintBars } from "./bar";
import { hookXPChat } from "./chat";
import { hookQuestLog, setTotals as showInLog } from "./questlog";
import { active, learn, levelText, pctText, project, totals } from "./xp";

function refresh(this: void): void {
  const t = totals();
  paintBars(t);
  showInLog(t);
}

hookBars();
hookQuestLog();
hookXPChat();

events
  .on("PLAYER_ENTERING_WORLD", () => {
    learn();
    refresh();
  })
  .on("PLAYER_XP_UPDATE", () => {
    learn();
    refresh();
  })
  .on("QUEST_LOG_UPDATE", refresh);

slash("QUESTXP", "/questxp", "/qxp").fallback(() => {
  if (!active()) return print("|cffffd100QuestXP|r: no XP to gain at this level.");
  const t = totals();
  print(string.format("|cffffd100QuestXP|r: ready %s (%s) -> Lv %s, all %s (%s) -> Lv %s",
    BreakUpLargeNumbers(t.ready), pctText(t.ready), levelText(project(t.ready)),
    BreakUpLargeNumbers(t.all), pctText(t.all), levelText(project(t.all))));
});
