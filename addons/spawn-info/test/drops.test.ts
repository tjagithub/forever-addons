import { expect, finish, test } from "@forever/testing";
import { dropLines, questLines } from "../src/drops";
import { needs } from "../src/wanted";
import { grinds, spread, verdict } from "../src/effort";
import { correction } from "../src/tally";
import { numbers } from "../src/packed";

// Kobold Candles (60) wants Large Candle (772), which Kobold Miner (40) drops 66% of the time.
const QUEST = 60, MINER = 40, CANDLE = 772;
let onQuest = true;
let finished = false;
const log = _G as unknown as Record<string, unknown>;
log["C_QuestLog"] = {
  GetNumQuestLogEntries: () => $multi(onQuest ? 1 : 0, 1),
  GetInfo: () => ({ questID: QUEST, isHeader: false }),
  GetQuestObjectives: () => [{ text: "Large Candle: 3/8", type: "item", finished, numFulfilled: 3, numRequired: 8 }],
  IsOnQuest: (id: number) => id === QUEST,
  IsComplete: () => false,
};
log["C_Item"] = {
  GetItemNameByID: (id: number) => (id === CANDLE ? "Large Candle" : undefined),
  GetItemIconByID: () => 1,
  RequestLoadItemDataByID: () => undefined,
};

test("reads packed pairs", () => {
  const n = numbers("772:66 773:0.5");
  expect(n.length).toBe(4);
  expect(n[3]).toBe(0.5);
});

test("a mob shows only items a quest in the log needs", () => {
  const lines = dropLines(MINER);
  expect(lines.length).toBe(1);
  expect(lines[0]).toBe("|T1:14:14|t Large Candle ~66%");
  onQuest = false;
  expect(dropLines(MINER).length).toBe(0);
  onQuest = true;
});

test("a quest lists its best mobs", () => {
  const lines = questLines(QUEST);
  expect(lines.length).toBe(2);
  expect(string.find(lines[0], "~66% Kobold Miner", 1, true)[0] !== undefined).toBe(true);
});

test("a finished objective hides the line", () => {
  finished = true;
  expect(needs(QUEST, "Large Candle")).toBe(false);
  expect(dropLines(MINER).length).toBe(0);
  expect(questLines(QUEST).length).toBe(0);
});

test("kills left count only what is still missing", () => {
  finished = false;
  expect(grinds(QUEST)[CANDLE].need).toBe(5);
  finished = true;
  expect(grinds(QUEST)[CANDLE] === undefined).toBe(true);
});

test("kills spread from lucky to unlucky", () => {
  // One item at 1%: 1 - 0.99^n passes 10% at 11 kills and 90% at 230.
  const [low, mid, high] = spread({ need: 1, rate: 0.01 });
  expect(low).toBe(11);
  expect(mid).toBe(100);
  expect(high).toBe(230);
  const [a, b, c] = spread({ need: 5, rate: 1 });
  expect(a + b + c).toBe(15);
});

test("long grinds are marked before they are accepted", () => {
  expect(verdict(596)).toBe("|cffe02020(avoid)|r");
  expect(verdict(QUEST) === undefined).toBe(true);
  // An Old History Book starts from the very item it asks for.
  expect(verdict(337) === undefined).toBe(true);
});

finish();
