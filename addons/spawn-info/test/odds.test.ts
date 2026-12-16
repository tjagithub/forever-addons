import { expect, finish, test } from "@forever/testing";
import { odds } from "../src/odds";

test("nothing is said until the mob is two levels up", () => {
  expect(odds(1, "melee", 0) === undefined).toBe(true);
  expect(odds(2, "melee", 0)).toBe("6% miss, 30% glance");
});

test("hit comes off the miss chance, and only melee glances", () => {
  expect(odds(3, "melee", 2)).toBe("7% miss, 40% glance");
  expect(odds(3, "spell", 2)).toBe("15% miss");
  expect(odds(2, "spell", 20)).toBe("1% miss");
});

finish();
