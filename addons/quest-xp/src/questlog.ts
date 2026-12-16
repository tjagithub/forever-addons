import { decorateTitles } from "@forever/kit/quest";
import { readable } from "@forever/kit/secret";
import { text } from "@forever/kit/ui";
import { active, levelText, pctText, project, questXP, tooltipLines, type Totals } from "./xp";

declare const QuestScrollFrame: Frame & {
  SearchBox: EditBox;
};
declare const QuestLogCount: Frame;

const WIDEN = 50;
let summary: FontString | undefined;
let current: Totals = { ready: 0, all: 0 };

// Blizzard resizes both boxes on every update; take some search box width for the projection.
function updateSummary(): void {
  if (!summary) {
    summary = text(QuestLogCount, "ARTWORK", "GameFontHighlightSmall").point("LEFT", 8, 0).done();
    QuestLogCount.EnableMouse(true);
    QuestLogCount.HookScript("OnEnter", () => {
      if (!active()) return;
      GameTooltip.SetOwner(QuestLogCount, "ANCHOR_BOTTOMRIGHT");
      GameTooltip.AddLine("Quest XP", 1, 1, 1);
      tooltipLines(GameTooltip, current);
      GameTooltip.Show();
    });
    QuestLogCount.HookScript("OnLeave", () => GameTooltip.Hide());
  }
  const on = active() && current.all > 0;
  summary.SetShown(on);
  const box = QuestScrollFrame.SearchBox;
  const boxWidth = readable(box.GetWidth(), 0);
  if (on && boxWidth > 150) {
    box.SetWidth(boxWidth - WIDEN);
    QuestLogCount.SetWidth(100 + WIDEN);
  } else if (!on) QuestLogCount.SetWidth(100);
  summary.SetText("|cffffd100Lv|r " + levelText(project(current.all)));
}

export function setTotals(t: Totals): void {
  current = t;
  if (summary && QuestLogCount.IsVisible()) updateSummary();
}

export function hookQuestLog(): void {
  hooksecurefunc("QuestLogQuests_Update", () => {
    if (active())
      decorateTitles((id) => {
        const xp = questXP(id);
        return xp > 0 ? "|cff80c8ff" + pctText(xp) + "|r" : undefined;
      });
    updateSummary();
  });
}
