import "./setup";
import { expect, finish, test } from "@forever/testing";
import { toggleUpgrades } from "../src/upgrades";
import { toggle, zoom } from "../src/window";

const g = _G as unknown as Record<string, unknown>;
const names: Record<number, string | undefined> = { [1]: "First", [2]: "Second", [3]: "Alone", [4]: "Horde only" };
const none = () => undefined;
const lib = {
  Quest: {
    GetAllIds: () => [1, 2, 3, 4],
    name: (id: number) => names[id],
    questLevel: () => 10,
    requiredLevel: () => 1,
    requiredRaces: (id: number) => (id === 4 ? 2 : 0),
    requiredClasses: none,
    zoneOrSort: () => 40,
    preQuestGroup: none,
    preQuestSingle: (id: number) => (id === 2 ? [1] : undefined),
    nextQuestInChain: none,
    breadcrumbForQuestId: none,
    startedBy: () => [[7]],
    finishedBy: () => [[7]],
  },
  Npc: { name: () => "Gryan", spawns: none },
};
g["GetLibQuestieDB"] = () => $multi(lib);
g["C_Map"] = { GetAreaInfo: () => "Westfall" };
g["C_QuestLog"] = { IsQuestFlaggedCompleted: (id: number) => id === 1, IsOnQuest: () => false, IsComplete: () => false };
stub("UnitRace", () => $multi("Human", "Human", 1));
stub("UnitClass", () => $multi("Mage", "MAGE", 8));
stub("UnitLevel", () => 10);
g["C_Timer"] = { After: (_s: number, fn: (this: void) => void) => fn() };
stub("GetRealZoneText", () => "Westfall");

test("opening reads the quests and draws them", () => {
  toggle();
  const root = g["QuestBookFrame"] as { GetScript(name: string): (this: void) => void };
  root.GetScript("OnUpdate")();
  expect(root.GetScript("OnUpdate")).toBe(undefined as never);
});

stub("GetCursorPosition", () => $multi(100, 100));

test("zoom stays within its limits", () => {
  expect(zoom(10)).toBe(1.5);
  expect(zoom(0.01)).toBe(0.4);
});

stub("GetTime", () => 0);

test("the upgrades window opens and closes", () => {
  toggleUpgrades();
  toggleUpgrades();
});

finish();
