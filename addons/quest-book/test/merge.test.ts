import { expect, finish, test } from "@forever/testing";
import { chains, type Quest, type Quests, type Status } from "../src/graph";
import { keyOf, merge } from "../src/merge";

const quest = (id: number, any: number[] = []): Quest => ({ id, zone: 40, level: 10, minLevel: 1, all: [], any, leads: [] });
// 1-2 are camping professions, 3-4 two bounties, 5-6 one chain whose parts share a name.
const quests: Quests = { [1]: quest(1), [2]: quest(2), [3]: quest(3), [4]: quest(4), [5]: quest(5), [6]: quest(6, [5]) };
const NAMES: Record<number, string> = { [1]: "Camping 101: Mining", [2]: "Camping 101: Cooking", [3]: "Wanted: Hogger", [4]: "Wanted: Gath", [5]: "Brotherhood", [6]: "Brotherhood" };
const state = (id: number): Status => (id === 1 ? "done" : "open");
const merged = merge(chains(quests, [1, 2, 3, 4, 5, 6]), (id) => NAMES[id], state);

test("professions fold into one that stays open", () => {
  expect(keyOf("Camping 101: First Aid")).toBe("Camping 101:");
  expect(merged.members[2]!.length).toBe(2);
});

test("different bounties and the parts of a chain stay apart", () => {
  expect(merged.chains.length).toBe(4);
  expect(merged.chains[3].ids.length).toBe(2);
});

finish();
