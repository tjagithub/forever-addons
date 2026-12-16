import { expect, finish, test } from "@forever/testing";
import { dropLines, questLines } from "../src/drops";
import { shorten } from "../src/questie";
import { counted } from "../src/tally";
import { watchCorpses } from "../src/corpses";

// Bristle Hills Bandits (94535) wants Stolen Ore (265358), as Questie lists it.
const QUEST = 94535, ORE = 265358, BRUTE = 255769;
const NAMES: Record<number, string | undefined> = { [255769]: "Redridge Brute", [255770]: "Redridge Mystic", [255772]: "Redridge Trapper", [255774]: "Redridge Scout", [255906]: "Snargl" };
const g = _G as unknown as Record<string, unknown>;
g["C_QuestLog"] = {
  GetNumQuestLogEntries: () => $multi(1, 1),
  GetInfo: () => ({ questID: QUEST, isHeader: false }),
  GetQuestObjectives: () => [{ text: "Stolen Ore: 0/40", type: "item", finished: false, numFulfilled: 0, numRequired: 40 }],
  IsComplete: () => false,
  IsOnQuest: () => true,
  GetTitleForQuestID: () => "Bristle Hills Bandits",
};
g["C_Item"] = { GetItemNameByID: () => "Stolen Ore", GetItemIconByID: () => 1, RequestLoadItemDataByID: () => undefined };
g["C_Timer"] = { After: (_s: number, fn: (this: void) => void) => fn() };
stub("CanLootUnit", () => false);
watchCorpses();

test("names drop a shared first word", () => {
  expect(shorten(["Redridge Brute", "Redridge Mystic", "Snargl"])).toBe("Redridge Brute, Mystic, Snargl");
  expect(shorten(["A One", "A Two", "B", "C"])).toBe("A One, Two, B +1");
});

test("without Questie a new quest adds nothing", () => {
  expect(questLines(QUEST).length).toBe(0);
  expect(dropLines(BRUTE).length).toBe(0);
});

test("with Questie it lists the mobs on one line", () => {
  g["LibQuestieDB"] = {
    RequireContract: () => $multi(true, undefined),
    Quest: { objectives: (id: number) => (id === QUEST ? { [3]: [[ORE]] } : {}) },
    Item: { npcDrops: (id: number) => (id === ORE ? [255769, 255770, 255772, 255774, 255906] : undefined) },
    Npc: { name: (id: number) => NAMES[id] },
  };
  const lines = questLines(QUEST);
  expect(lines.length).toBe(1);
  expect(lines[0]).toBe("|T1:14:14|t Stolen Ore: Redridge Brute, Mystic, Trapper +2");
  expect(dropLines(BRUTE)[0]).toBe("|T1:14:14|t Stolen Ore");
});

test("kills count from the first one, before any drop", () => {
  for (let i = 1; i <= 3; i++) fire("PARTY_KILL", "Player-1-1", string.format("Creature-0-1-0-1-%d-%010d", BRUTE, i));
  expect(counted(BRUTE)[ORE].kills).toBe(3);
  expect(questLines(QUEST)[1]).toBe("    |cff80c8ffyours 0% (0/3)|r");
});

finish();
