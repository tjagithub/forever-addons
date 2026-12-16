import { expect, finish, test } from "@forever/testing";
import { dpsAt, threatLine } from "../src/threat";

// Kobold Vermin (6) spawns at levels 1 and 2.
const VERMIN = 6;
let health = 1000;
stub("UnitTokenFromGUID", () => "mouseover");
stub("UnitCanAttack", () => true);
stub("UnitLevel", () => 2);
stub("UnitHealthMax", () => health);
stub("UnitArmor", () => $multi(0, 0, 0, 0));

test("damage follows the level and unknown creatures say nothing", () => {
  expect(dpsAt(VERMIN, 2)! > dpsAt(VERMIN, 1)!).toBe(true);
  expect(dpsAt(999999, 2) === undefined).toBe(true);
});

test("the rating follows your health", () => {
  expect(string.find(threatLine(VERMIN, "guid")!, "Weak")[0] !== undefined).toBe(true);
  health = 10;
  expect(string.find(threatLine(VERMIN, "guid")!, "Strong")[0] !== undefined).toBe(true);
});

finish();
