import { expect, finish, test } from "@forever/testing";
import { type Lib, read } from "../src/questie";

const PALADIN = 2, DRUID = 11;
const none = () => undefined;
// 1 is masked to paladins, 2 is only filed under Paladin, 3 is anyone's.
const lib = {
  Quest: {
    name: () => "Quest",
    requiredRaces: none,
    requiredClasses: (id: number) => (id === 1 ? 2 : undefined),
    zoneOrSort: (id: number) => (id === 3 ? 40 : -141),
    questLevel: () => 10,
    requiredLevel: none,
    preQuestGroup: none,
    preQuestSingle: none,
    nextQuestInChain: none,
    breadcrumbForQuestId: none,
  },
} as unknown as Lib;

test("another class's quests are left out, masked or not", () => {
  for (const id of [1, 2]) {
    expect(read(lib, id, 1, DRUID) === undefined).toBe(true);
    expect(read(lib, id, 1, PALADIN) === undefined).toBe(false);
  }
  expect(read(lib, 3, 1, DRUID) === undefined).toBe(false);
});

finish();
