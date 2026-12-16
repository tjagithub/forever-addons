import { expect, finish, test } from "@forever/testing";
import { immuneLine } from "../src/immune";

let cls = "DRUID";
stub("UnitClass", () => $multi("", cls, 0));
const has = (line: string | undefined, icon: string) => line !== undefined && string.find(line, icon, 1, true)[0] !== undefined;

// Skeletal Warrior (48) can't bleed; Burning Exile (2760) shrugs off fire.
test("only what your class would try is shown", () => {
  expect(has(immuneLine(48), "Disembowel")).toBe(true);
  expect(has(immuneLine(2760), "FireBolt")).toBe(false);
  cls = "MAGE";
  expect(has(immuneLine(2760), "FireBolt")).toBe(true);
  expect(has(immuneLine(48), "Disembowel")).toBe(false);
});

finish();
