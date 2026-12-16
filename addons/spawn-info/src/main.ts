import { LABELS, RESPAWN, SHARED } from "./data";
import { watchCorpses } from "./corpses";
import { creatureID } from "./creature";
import { dropLines, questLines } from "./drops";
import { immuneLine } from "./immune";
import { verdict } from "./effort";
import { oddsLine } from "./odds";
import { threatLine } from "./threat";
import { decorateTitles } from "@forever/kit/quest";
import { readable } from "@forever/kit/secret";

const ICON = 14;
const CLOCK = string.format("|A:auctionhouse-icon-clock:%d:%d|a ", ICON, ICON);
const GROUP = string.format("|A:socialqueuing-icon-group:%d:%d|a ", ICON, ICON);

// What TooltipDataProcessor hands a unit post-call.
interface UnitData {
  guid?: MaybeSecret<string>;
}

function annotate(this: void, tt?: GameTooltip, data?: UnitData): void {
  const id = creatureID(data?.guid);
  if (!tt || id === undefined) return;
  const threat = threatLine(id, data!.guid!);
  if (threat !== undefined) tt.AddLine(threat, 1, 1, 1);
  const chances = oddsLine(data!.guid!);
  if (chances !== undefined) tt.AddLine(chances, 0.6, 0.6, 0.6);
  const immune = immuneLine(id);
  if (immune !== undefined) tt.AddLine(immune, 1, 0.5, 0.5);
  for (const line of dropLines(id)) tt.AddLine(line, 1, 0.82, 0);
  const r = RESPAWN[id], s = SHARED[id];
  if (r === undefined && s === undefined) return;
  const time = r === undefined ? "" : CLOCK + LABELS[r];
  const group = s === undefined ? "" : GROUP + s;
  tt.AddLine(time !== "" && group !== "" ? time + "   " + group : time + group, 0.75, 0.75, 0.75, true);
}

TooltipDataProcessor.AddTooltipPostCall(Enum.TooltipDataType.Unit, annotate);

// The quest log binds its OnEnter in XML, out of reach of hooksecurefunc, but fires this once its tooltip is up.
const registry = _G["EventRegistry"] as { RegisterCallback(this: unknown, event: string, fn: AnyFn, owner: unknown): void };
registry.RegisterCallback("QuestMapLogTitleButton.OnEnter", function (this: void, _owner: unknown, _button: unknown, quest: number) {
  const lines = questLines(quest);
  if (lines.length === 0) return;
  GameTooltip.AddLine(" ");
  for (const line of lines) GameTooltip.AddLine(line, 1, 0.82, 0, true);
  GameTooltip.Show();
}, "SpawnInfo");

watchCorpses();

hooksecurefunc("QuestLogQuests_Update", () => decorateTitles(verdict));

declare const QuestInfoTitleHeader: FontString;
declare const QuestInfoFrame: Frame & { questLog?: boolean };
// Quest giver and log details share this title. The log draws in two passes but sets the title once, so tag it once.
hooksecurefunc("QuestInfo_Display", () => {
  const id = QuestInfoFrame.questLog ? C_QuestLog.GetSelectedQuest() : (GetQuestID() as number);
  const tag = verdict(id);
  const title = readable(QuestInfoTitleHeader.GetText(), "");
  if (tag === undefined || title === "" || string.find(title, tag, 1, true)[0] !== undefined) return;
  QuestInfoTitleHeader.SetText(title + " " + tag);
});
