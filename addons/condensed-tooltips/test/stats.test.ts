import { expect, finish, test } from "@forever/testing";
import { annotate } from "../src/stats";

const g = _G as unknown as Record<string, unknown>;
g["SPELL_STAT2_NAME"] = "Agility";
g["SPELL_STAT3_NAME"] = "Stamina";
g["UnitStat"] = () => $multi(100, 100, 0, 0);
g["UnitClass"] = () => $multi("Druid", "DRUID", 11);
g["GetCritChanceFromStat"] = (_: number, value: number) => value * 0.0005;
g["GetAttackPowerForStat"] = () => 0;
g["GetDodgeChanceFromAttribute"] = () => 0.05;
g["UnitHPPerStamina"] = () => 10;
g["GetUnitMaxHealthModifier"] = () => 1;

test("says what a druid's agility is worth", () => {
  expect(annotate("+10 Agility")).toBe("+10 Agility |cff9d9d9d(0.50% crit, 10 cat AP, 0.50% dodge, 20 armor)|r");
});

test("says what stamina is worth, gained or lost", () => {
  expect(annotate("+10 Stamina")).toBe("+10 Stamina |cff9d9d9d(100 health)|r");
  expect(annotate("-5 Stamina")).toBe("-5 Stamina |cff9d9d9d(-50 health)|r");
});

test("leaves other lines alone", () => {
  expect(annotate("+10 Fire Resistance")).toBe(undefined);
  expect(annotate("Durability 40 / 40")).toBe(undefined);
});

finish();
