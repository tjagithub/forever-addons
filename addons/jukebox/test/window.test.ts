import "./setup";
import { expect, finish, test } from "@forever/testing";
import { mini, player, toggle, toggleMusic } from "../src/window";

const g = _G as unknown as Record<string, unknown>;
stub("PlayMusic", () => true);
stub("StopMusic", () => {});
stub("GetTime", () => 0);
g["C_Timer"] = { After: () => {} };
g["C_CVar"] = { GetCVarBool: () => true };

test("opens, plays a track and stops", () => {
  toggle();
  toggleMusic();
  expect(player.current !== undefined).toBe(true);
  toggleMusic();
  expect(player.current === undefined).toBe(true);
});

test("closing the window mid-track leaves the miniplayer", () => {
  toggleMusic();
  toggle();
  const hooks = calls(g["JukeboxFrame"] as object, "HookScript") as [string, (this: void) => void][];
  for (const [name, fn] of hooks) if (name === "OnHide") fn();
  expect(mini.root.IsShown()).toBe(true);
});

test("starting music with the window closed shows the miniplayer", () => {
  toggleMusic();
  mini.root.Hide();
  toggleMusic();
  expect(mini.root.IsShown()).toBe(true);
});

finish();
