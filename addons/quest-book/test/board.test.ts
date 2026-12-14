import { expect, finish, test } from "@forever/testing";
import { board, columns, slots } from "../src/board";
import { chains, type Quest, type Quests } from "../src/graph";

const quest = (id: number, level: number, any: number[] = []): Quest => ({ id, zone: 40, level, minLevel: 1, all: [], any, leads: [] });
// 1 to 2 stay in one range, 3 is in a later one, 4 is lower than what comes before it; 5 stands alone.
const quests: Quests = { [1]: quest(1, 10), [2]: quest(2, 12, [1]), [3]: quest(3, 17, [2]), [4]: quest(4, 9, [3]), [5]: quest(5, 11) };
const found = chains(quests, [1, 2, 3, 4, 5]);
const info = { name: (id: number) => "Q" + id, done: (id: number) => id === 5, hub: () => ({ key: 9, name: "Near Gryan" }) };

test("a range holds its steps in order, and nothing sits left of what comes first", () => {
  const at = slots(found[0], quests);
  expect(at[1][0] * 10 + at[1][1]).toBe(20);
  expect(at[2][0] * 10 + at[2][1]).toBe(21);
  expect(at[3][0] * 10 + at[3][1]).toBe(30);
  expect(at[4][0] * 10 + at[4][1]).toBe(31);
});

test("columns widen to fit steps, and finished lanes sink", () => {
  const b = board(found, quests, info);
  expect(b.lanes[0].title).toBe("Q1");
  expect(b.lanes[1].title).toBe("Near Gryan");
  expect(b.lanes[1].done).toBe(1);
});

test("empty ranges are dropped, but yours stays as a stub", () => {
  const lanes = board(found, quests, info).lanes;
  const of = (mine: number) => columns(lanes, mine, 100, 30).map((c) => c.band + ":" + c.width).join(" ");
  expect(of(2)).toBe("2:200 3:200");
  expect(of(6)).toBe("2:200 3:200 6:30");
});

finish();
