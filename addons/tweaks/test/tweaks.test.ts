import "./setup";
import { expect, finish, test } from "@forever/testing";
import { change, same, step } from "../src/cvars";
import { ALL, CHANGED, entries } from "../src/view";
import { register, toggle } from "../src/window";

const values: Record<string, string> = { ffxGlow: "1", nameplateMaxDistance: "45.000000", cameraZoomSpeed: "30" };
const defaults: Record<string, string> = { ffxGlow: "1", nameplateMaxDistance: "45", cameraZoomSpeed: "20" };
let combat = false;

stub("InCombatLockdown", () => combat);
const g = _G as unknown as Record<string, unknown>;
g["C_CVar"] = {
  GetCVarInfo: (name: string) => $multi(values[name], defaults[name], false, false, false, name === "nameplateMaxDistance", false),
  SetCVar: (name: string, value: string) => {
    values[name] = value;
    return true;
  },
};
stub("ConsoleGetAllCommands", () =>
  ["nameplateMaxDistance", "ffxGlow", "cameraZoomSpeed"].map((command) => ({ command, help: "help for " + command, commandType: 0 })),
);
g["Settings"] = { RegisterCanvasLayoutCategory: () => ({}), RegisterAddOnCategory: () => {} };

test("lists a section, everything, and what differs from default", () => {
  expect(entries("Nameplates", "").length).toBe(1);
  expect(entries(ALL, "")[0].cvar).toBe("cameraZoomSpeed");
  expect(entries(CHANGED, "").length).toBe(1);
  expect(entries("Camera", "glow")[0].label).toBe("Screen glow");
});

test("refuses a secure setting in combat", () => {
  combat = true;
  expect(change("nameplateMaxDistance", "60") !== undefined).toBe(true);
  expect(change("ffxGlow", "0")).toBe(undefined);
  combat = false;
  expect(change("nameplateMaxDistance", "60")).toBe(undefined);
  expect(values["nameplateMaxDistance"]).toBe("60");
});

test("steps within limits and compares numbers as numbers", () => {
  expect(step("2.4", 0.2, 1, 2.6)).toBe("2.6");
  expect(step("2.6", 0.2, 1, 2.6)).toBe("2.6");
  expect(same("1.000000", "1")).toBe(true);
});

test("opens and closes", () => {
  register();
  toggle();
  toggle();
});

finish();
