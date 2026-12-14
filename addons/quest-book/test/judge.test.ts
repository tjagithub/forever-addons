import { expect, finish, test } from "@forever/testing";
import { judge } from "../src/judge";

const g = _G as unknown as Record<string, unknown>;
stub("UnitLevel", () => 20);
g["C_Item"] = { GetItemInfo: () => $multi("Staff", "item:1"), GetItemUniquenessByID: () => false };

test("goes by item level without Upgrade Scout", () => {
  expect(judge("scout")[0].by).toBe("item level");
});

test("asks Upgrade Scout for its best placement", () => {
  g["UpgradeScoutNS"] = {
    Roster: { Me: () => ({ class: "DRUID" }), Wields: () => true },
    Score: {
      Current: () => $multi({ name: "cat", title: "Cat" }), Context: () => ({}),
      Item: () => ({ itemID: 1, invType: "INVTYPE_2HWEAPON", classID: 2, subClassID: 10 }), Value: () => 30, OffValue: () => undefined,
    },
    Compare: { Handles: () => true, Gains: () => [{ delta: -1 }, { delta: 4, percent: 0.125 }] },
    Wants: { Hands: () => undefined },
  };
  const [scout, after] = judge("");
  expect(scout.by).toBe("Upgrade Scout (Cat)");
  expect(scout.rate(1)?.text).toBe("+12.5%");
  expect(after).toBe("level");
  expect(judge(after)[0].by).toBe("item level");
});

finish();
