import { expect, finish, test } from "@forever/testing";
import { type Item, upgrade, type Worn } from "../src/gear";

const item = (equipLoc: string, worth: number, classId = 4, subclass = 3): Item => ({ id: 1, equipLoc, worth, classId, subclass });
const wearing = (gear: Record<number, Worn>) => (slot: number) => gear[slot];

test("beats the weaker ring, and fills an empty slot", () => {
  const rings = wearing({ 11: item("INVTYPE_FINGER", 20, 4, 0), 12: item("INVTYPE_FINGER", 10, 4, 0) });
  expect(upgrade(item("INVTYPE_FINGER", 15, 4, 0), rings)?.slot).toBe(12);
  expect(upgrade(item("INVTYPE_HEAD", 15), wearing({}))?.gain).toBe(15);
});

test("never trades down an armour type", () => {
  const mail = wearing({ 5: item("INVTYPE_CHEST", 10) });
  expect(upgrade(item("INVTYPE_ROBE", 30, 4, 1), mail)).toBe(undefined);
  expect(upgrade(item("INVTYPE_CHEST", 30), mail)?.gain).toBe(20);
});

test("a two-hander counts for the off hand, and one-handers need dual wield to go there", () => {
  const great = wearing({ 16: item("INVTYPE_2HWEAPON", 30, 2) });
  expect(upgrade(item("INVTYPE_SHIELD", 25, 4, 6), great)).toBe(undefined);
  const shield = wearing({ 16: item("INVTYPE_WEAPON", 30, 2), 17: item("INVTYPE_SHIELD", 5, 4, 6) });
  expect(upgrade(item("INVTYPE_WEAPON", 25, 2), shield)).toBe(undefined);
});

finish();
