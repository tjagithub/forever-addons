import { readable } from "@forever/kit/secret";
import { text } from "@forever/kit/ui";
import { active, levelText, pctText, project, questXP, tooltipLines, type Totals } from "./xp";

interface TitleButton extends Button {
  questID?: number;
  Text: FontString;
}
declare const QuestScrollFrame: Frame & {
  titleFramePool: { EnumerateActive(): LuaIterable<LuaMultiReturn<[TitleButton, boolean]>> };
  Contents: Frame & { Layout(): void };
  SearchBox: EditBox;
};
declare const QuestLogCount: Frame;

const WIDEN = 50;
let summary: FontString | undefined;
let current: Totals = { ready: 0, all: 0 };

// Appending to the title can wrap it, so grow the button and re-run the layout when that happens.
function decorateTitles(): void {
  let grew = false;
  for (const [button] of QuestScrollFrame.titleFramePool.EnumerateActive()) {
    const xp = button.questID !== undefined ? questXP(button.questID) : 0;
    if (xp > 0) {
      const before = readable(button.Text.GetHeight(), 0);
      button.Text.SetText(button.Text.GetText() + " |cff80c8ff" + pctText(xp) + "|r");
      const grow = readable(button.Text.GetHeight(), before) - before;
      if (grow > 0.5) {
        button.SetHeight(readable(button.GetHeight(), 0) + grow);
        grew = true;
      }
    }
  }
  if (grew) QuestScrollFrame.Contents.Layout();
}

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
    if (active()) decorateTitles();
    updateSummary();
  });
}
