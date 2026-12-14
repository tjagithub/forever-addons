import { expect, finish, test } from "@forever/testing";
import { Loader } from "../src/rewards";

const g = _G as unknown as Record<string, unknown>;
const asked: number[] = [];
g["C_QuestLog"] = { RequestLoadQuestByID: (id: number) => asked.push(id) };
stub("HaveQuestRewardData", () => true);
stub("GetNumQuestLogRewards", () => 1);
stub("GetQuestLogRewardInfo", () => $multi("Boots", 1, 1, 2, true, 100));
stub("GetNumQuestLogChoices", () => 1);
stub("GetQuestLogChoiceInfo", () => $multi("Staff", 1, 1, 2, true, 200));

test("reads a quest's items once the server answers", () => {
  const loader = new Loader();
  loader.add([166]);
  loader.step(0);
  expect(asked[0]).toBe(166);
  loader.loaded(166, 0.1);
  loader.step(0.2);
  expect(loader.rewards[166]?.[0].item).toBe(100);
  expect(loader.rewards[166]?.[1].choice).toBe(true);
  expect(loader.left).toBe(0);
});

test("gives up on a quest the server never answers", () => {
  const loader = new Loader();
  loader.add([1]);
  loader.step(0);
  loader.step(1);
  expect(loader.left).toBe(1);
  loader.step(10);
  expect(loader.left).toBe(0);
});

finish();
