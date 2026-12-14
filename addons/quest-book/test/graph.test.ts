import { expect, finish, test } from "@forever/testing";
import { chains, layout, type Quest, type Quests, status } from "../src/graph";

const quest = (id: number, more: Partial<Quest> = {}): Quest => ({ id, zone: 40, level: 10, minLevel: 1, all: [], any: [], leads: [], ...more });
// 1 opens 2 and 3, 4 needs both; 5 stands alone.
const quests: Quests = { [1]: quest(1), [2]: quest(2, { any: [1] }), [3]: quest(3, { any: [1] }), [4]: quest(4, { all: [2, 3] }), [5]: quest(5, { any: [99] }) };
const found = chains(quests, [1, 2, 3, 4, 5]);
const progress = (done: number[], level = 10) => ({ done: (id: number) => done.includes(id), onQuest: () => false, complete: () => false, level });

test("linked quests form one chain", () => {
  expect(found.length).toBe(2);
  expect(found[0].ids.length).toBe(4);
});

test("columns follow the order, rows split at a fork", () => {
  const l = layout(found[0]);
  expect(l.cols).toBe(3);
  expect(l.rows).toBe(2);
  const at = l.cells.map((c) => c.id + ":" + c.col + "," + c.row);
  for (const want of ["1:0,0", "2:1,0", "3:1,1", "4:2,0"]) expect(at.includes(want)).toBe(true);
});

test("a loop in the data still lays out", () => {
  const loop: Quests = { [1]: quest(1, { any: [2] }), [2]: quest(2, { any: [1] }) };
  expect(layout(chains(loop, [1, 2])[0]).cells.length).toBe(2);
});

test("a quest is locked until what comes first is done", () => {
  expect(status(quests[4]!, quests, progress([1, 2]))).toBe("locked");
  expect(status(quests[4]!, quests, progress([1, 2, 3]))).toBe("open");
  expect(status(quests[2]!, quests, progress([1]))).toBe("open");
  expect(status(quests[5]!, quests, progress([]))).toBe("open");
  expect(status(quest(6, { minLevel: 20 }), quests, progress([]))).toBe("locked");
});

finish();
