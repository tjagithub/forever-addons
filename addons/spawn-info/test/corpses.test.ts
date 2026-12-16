import { expect, finish, test } from "@forever/testing";
import { watchCorpses } from "../src/corpses";
import { dropLines, questLines } from "../src/drops";
import { killsToGo, verdict } from "../src/effort";
import { correction, counted, total } from "../src/tally";

// Kobold Candles (60): Large Candle (772) from Kobold Miner (40). 999001 is a quest only Forever has.
const QUEST = 60, MINER = 40, CANDLE = 772, NEW_QUEST = 999001, NEW_MOB = 999002, NEW_ITEM = 999003;
const g = _G as unknown as Record<string, unknown>;
let have = 0;
let slots: { link: string | undefined; guid: string }[] = [];
let hasLoot = true;
g["C_QuestLog"] = {
  GetNumQuestLogEntries: () => $multi(2, 2),
  GetInfo: (i: number) => ({ questID: i === 1 ? QUEST : NEW_QUEST, isHeader: false }),
  GetQuestObjectives: (id: number) => [
    { text: id === QUEST ? "Large Candle: 0/8" : "Odd Gear: 0/5", type: "item", finished: false, numFulfilled: have, numRequired: id === QUEST ? 8 : 5 },
  ],
  IsComplete: () => false,
  IsOnQuest: () => true,
  GetTitleForQuestID: () => "Kobold Candles",
};
g["C_Item"] = {
  GetItemNameByID: (id: number) => (id === CANDLE ? "Large Candle" : "Odd Gear"),
  GetItemIconByID: () => 1,
  RequestLoadItemDataByID: () => undefined,
};
g["C_Timer"] = { After: (_s: number, fn: (this: void) => void) => fn() };
stub("CanLootUnit", () => hasLoot);
stub("GetNumLootItems", () => slots.length);
stub("GetLootSlotType", () => 1);
stub("GetLootSlotLink", (i: number) => slots[i - 1].link);
stub("GetLootSourceInfo", (i: number) => $multi(slots[i - 1].guid, 1));
watchCorpses();

let serial = 0;
const guidOf = (mob: number): string => string.format("Creature-0-1-0-1-%d-%010d", mob, ++serial);
const link = (id: number, name: string): string => string.format("|cff9d9d9d|Hitem:%d::::|h[%s]|h|r", id, name);
function kill(mob: number, item?: string): string {
  const guid = guidOf(mob);
  hasLoot = item !== undefined;
  fire("PARTY_KILL", "Player-1-1", guid);
  if (item !== undefined) {
    slots = [{ link: item, guid }];
    fire("LOOT_READY", true);
    fire("LOOT_OPENED", true, false);
  }
  return guid;
}

test("a corpse counts once, looted or empty", () => {
  kill(MINER, link(CANDLE, "Large Candle"));
  kill(MINER);
  kill(MINER, link(1, "Cracked Pick"));
  expect(counted(MINER)[CANDLE].kills).toBe(3);
  expect(counted(MINER)[CANDLE].drops).toBe(1);
  expect(dropLines(MINER)[0]).toBe("|T1:14:14|t Large Candle ~66% |cff80c8ffyours 33% (1/3)|r");
});

test("pickpocketing and unloaded links don't count", () => {
  slots = [{ link: link(CANDLE, "Large Candle"), guid: guidOf(MINER) }];
  fire("LOOT_READY", true);
  kill(MINER, "");
  expect(total(CANDLE).kills).toBe(3);
});

test("a dry run lowers the rate and says so once", () => {
  expect(verdict(QUEST) === undefined).toBe(true);
  for (let i = 0; i < 40; i++) kill(MINER);
  expect(correction(CANDLE) < 0.3).toBe(true);
  expect(verdict(QUEST)).toBe("|cffe02020(abandon)|r");
  expect(printed().filter((l) => string.find(l, "Better to abandon", 1, true)[0] !== undefined).length).toBe(1);
});

test("near the end even a bad rate is worth finishing", () => {
  have = 7;
  expect(killsToGo(QUEST) < 25).toBe(true);
  expect(verdict(QUEST) === undefined).toBe(true);
  have = 0;
});

test("a drop the database lacks is learned", () => {
  for (let i = 0; i < 5; i++) kill(NEW_MOB);
  expect(counted(NEW_MOB)[NEW_ITEM] === undefined).toBe(true);
  kill(NEW_MOB, link(NEW_ITEM, "Odd Gear"));
  expect(counted(NEW_MOB)[NEW_ITEM].kills).toBe(0);
  for (let i = 0; i < 10; i++) kill(NEW_MOB, i % 2 === 0 ? link(NEW_ITEM, "Odd Gear") : undefined);
  expect(dropLines(NEW_MOB)[0]).toBe("|T1:14:14|t Odd Gear |cff80c8ffyours 50% (5/10)|r");
  expect(questLines(NEW_QUEST).length).toBe(2);
});

finish();
