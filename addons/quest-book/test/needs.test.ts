import { expect, finish, test } from "@forever/testing";
import { needs } from "../src/needs";
import type { Lib } from "../src/questie";

const none = () => undefined;
// Two items: 10 is sold, 11 is neither sold nor dropped.
const lib = {
  Quest: {
    objectivesText: () => ["Bring both."],
    requiredSkill: () => [186, 230],
    objectives: () => [[], [], [[10], [11]]],
    requiredSourceItems: () => [10],
  },
  Item: {
    name: (id: number) => (id === 10 ? "Powder" : "Widget"),
    vendors: (id: number) => (id === 10 ? [5, 6] : undefined),
    npcDrops: none,
    objectDrops: none,
  },
  Npc: { name: () => "Rigg" },
} as unknown as Lib;

test("lists the wording, the skill and each item once", () => {
  const lines = needs(lib, 1, () => 3);
  expect(lines.length).toBe(4);
  expect(lines[1]).toBe("Takes Mining 230");
  expect(lines[2]).toBe("Powder (you have 3): sold by Rigg +1");
  expect(lines[3]).toBe("Widget (you have 3): not sold or dropped, so likely crafted");
});

finish();
