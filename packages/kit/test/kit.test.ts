import { afterCombat } from "@forever/kit/combat";
import { events } from "@forever/kit/events";
import { readable } from "@forever/kit/secret";
import { slash } from "@forever/kit/slash";
import { store } from "@forever/kit/store";
import { bar, frame } from "@forever/kit/ui";
import { expect, finish, test } from "@forever/testing";

test("on() handlers run in order and receive the payload", () => {
  const seen: string[] = [];
  events.on("PLAYER_TARGET_CHANGED", () => seen.push("a")).on("PLAYER_TARGET_CHANGED", () => seen.push("b"));
  fire("PLAYER_TARGET_CHANGED");
  expect(seen.join(",")).toBe("a,b");
});

test("once() fires a single time", () => {
  let count = 0;
  events.once("PLAYER_LEVEL_UP", () => count++);
  fire("PLAYER_LEVEL_UP", 2);
  fire("PLAYER_LEVEL_UP", 3);
  expect(count).toBe(1);
});

test("off() during dispatch does not skip the next handler", () => {
  const seen: string[] = [];
  const first = () => {
    seen.push("first");
    events.off("BAG_UPDATE", first);
  };
  events.on("BAG_UPDATE", first).on("BAG_UPDATE", () => seen.push("second"));
  fire("BAG_UPDATE", 0);
  fire("BAG_UPDATE", 0);
  expect(seen.join(",")).toBe("first,second,second");
});

test("unit() only wakes for its unit", () => {
  let hits = 0;
  events.unit("UNIT_HEALTH", "player", () => hits++);
  fire("UNIT_HEALTH", "target");
  fire("UNIT_HEALTH", "player");
  expect(hits).toBe(1);
});

test("builders chain and return the widget", () => {
  const f = frame("KitTestFrame").size(100, 50).point("TOP", 0, -10).done();
  expect(f).toBe(_G.KitTestFrame);
  expect(calls(f, "SetSize")![0][1]).toBe(50);
  expect(calls(f, "SetPoint")![0][0]).toBe("TOP");
});

test("bars pass secret values through untouched", () => {
  const secret = makeSecret(1234);
  const b = bar().range(0, secret).value(secret).done();
  expect(calls(b, "SetValue")![0][0] === (secret as unknown)).toBe(true);
  expect(readable(secret, -1)).toBe(-1);
  expect(readable(42, -1)).toBe(42);
});

test("slash commands dispatch by name, case-insensitively", () => {
  let got = "";
  slash("KITTEST", "/kt")
    .on("say", (args) => (got = args))
    .fallback((msg) => (got = "fallback:" + msg));
  runSlash("/kt SAY hello there");
  expect(got).toBe("hello there");
  runSlash("/kt nope");
  expect(got).toBe("fallback:nope");
});

test("store fills saved data with defaults on ADDON_LOADED", () => {
  _G.KitTestDB = { a: 5, nested: { x: 1 } };
  let readyWith: { a: number; b: number; nested: { x: number; y: number } } | undefined;
  const s = store("KitTestDB", { a: 1, b: 2, nested: { x: 0, y: 9 } }).ready((d) => (readyWith = d));
  expect(s.data.b).toBe(2);
  fire("ADDON_LOADED", "OtherAddon");
  expect(readyWith).toBe(undefined);
  fire("ADDON_LOADED", "TestAddon");
  expect(readyWith!.a).toBe(5);
  expect(readyWith!.b).toBe(2);
  expect(readyWith!.nested.y).toBe(9);
  expect(s.data).toBe(_G.KitTestDB);
});

test("afterCombat waits for combat to end", () => {
  let ran = 0;
  afterCombat(() => ran++);
  expect(ran).toBe(1);
  setCombat(true);
  afterCombat(() => ran++);
  afterCombat(() => ran++);
  expect(ran).toBe(1);
  setCombat(false);
  expect(ran).toBe(3);
});

finish();
