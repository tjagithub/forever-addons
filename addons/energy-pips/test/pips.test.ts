import { expect, finish, test } from "@forever/testing";
import { toggle, update } from "../src/pips";

const g = _G as unknown as Record<string, unknown>;
let energy: unknown = 65, kind = 3;
g["Enum"] = { PowerType: { Energy: 3, ComboPoints: 4 } };
let plate: unknown;
g["C_NamePlate"] = { GetNamePlateForUnit: () => plate };
g["UnitCanAttack"] = () => true;
g["UnitPowerType"] = () => $multi(kind, "ENERGY");
g["UnitPowerMax"] = () => 100;
g["UnitPower"] = () => energy;

const root = () => g["EnergyPipsFrame"] as { IsShown(): boolean };

test("shows while the character uses energy", () => {
  update();
  expect(root().IsShown()).toBe(true);
  kind = 0;
  update();
  expect(root().IsShown()).toBe(false);
  kind = 3;
});

test("passes secret energy to the bars without reading it", () => {
  energy = (g["makeSecret"] as (value: number) => unknown)(40);
  update();
  expect(root().IsShown()).toBe(true);
});

test("puts combo points on the target's nameplate, else above the bar", () => {
  const parent = () => (g["EnergyPipsCombo"] as { GetParent(): unknown }).GetParent();
  update();
  plate = (g["CreateFrame"] as (kind: string) => unknown)("Frame");
  update();
  expect((g["EnergyPipsCombo"] as { IsShown(): boolean }).IsShown()).toBe(true);
  expect(parent()).toBe(plate);
  plate = undefined;
  update();
  expect(parent()).toBe(g["EnergyPipsFrame"]);
});

test("can be hidden", () => {
  expect(toggle()).toBe(false);
  expect(root().IsShown()).toBe(false);
});

finish();
