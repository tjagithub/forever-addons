import { expect, finish, test } from "@forever/testing";
import { buildForms, type Context, type Gain, parse, shortText, toPattern } from "../src/chat";

_G.BreakUpLargeNumbers = function (this: void, n: number) {
  return tostring(n);
};

// The enUS strings from Forever's GlobalStrings.db2.
const S: Record<string, string> = {
  COMBATLOG_XPGAIN_FIRSTPERSON: "%s dies, you gain %d experience.",
  COMBATLOG_XPGAIN_FIRSTPERSON_GROUP: "%s dies, you gain %d experience. (+%d group bonus)",
  COMBATLOG_XPGAIN_FIRSTPERSON_RAID: "%s dies, you gain %d experience. (-%d raid penalty)",
  COMBATLOG_XPGAIN_EXHAUSTION1: "%s dies, you gain %d experience. (%s exp %s bonus)",
  COMBATLOG_XPGAIN_EXHAUSTION1_GROUP: "%s dies, you gain %d experience. (%s exp %s bonus, +%d group bonus)",
  COMBATLOG_XPGAIN_EXHAUSTION2: "%s dies, you gain %d experience. (%s exp %s bonus)",
  COMBATLOG_XPGAIN_EXHAUSTION4: "%s dies, you gain %d experience. (%s exp %s penalty)",
  COMBATLOG_XPGAIN_FIRSTPERSON_UNNAMED: "You gain %d experience.",
  COMBATLOG_XPGAIN_FIRSTPERSON_UNNAMED_GROUP: "You gain %d experience. (+%d group bonus)",
  COMBATLOG_XPGAIN_QUEST: "You gain %d experience. (%s exp %s bonus)",
};
const forms = buildForms((key) => S[key]);
const show = (text: string) => {
  const g = parse(text, forms);
  return g === undefined ? "nil" : string.format("%d r%d %s", g.xp, g.rested, tostring(g.kill));
};
const kill = (xp: number, rested = 0): Gain => ({ xp, rested, kill: true });
const ctx = (left: number | undefined, pool = 0): Context => ({ left, need: 2000, pool });

test("toPattern escapes magic characters and captures the placeholders", () => {
  expect(toPattern("You gain %d experience. (+%d group bonus)")).toBe("^You gain (%d+) experience%. %(%+(%d+) group bonus%)$");
});

test("duplicate formats are kept once", () => {
  expect(forms.length).toBe(9);
});

test("plain, rested, group, raid, penalty and quest lines", () => {
  expect(show("Kobold Vermin dies, you gain 45 experience.")).toBe("45 r0 true");
  expect(show("Kobold Vermin dies, you gain 90 experience. (+45 exp Rested bonus)")).toBe("90 r45 true");
  expect(show("Defias Thug dies, you gain 60 experience. (+12 group bonus)")).toBe("60 r0 true");
  expect(show("Defias Thug dies, you gain 30 experience. (-8 raid penalty)")).toBe("30 r0 true");
  expect(show("Defias Thug dies, you gain 80 experience. (+30 exp Rested bonus, +10 group bonus)")).toBe("80 r30 true");
  expect(show("Murloc dies, you gain 20 experience. (-20 exp Tired penalty)")).toBe("20 r-20 true");
  expect(show("You gain 250 experience.")).toBe("250 r0 false");
  expect(show("You gain 500 experience. (+250 exp Rested bonus)")).toBe("500 r250 false");
  expect(show("Mr. Smite (Boss) dies, you gain 300 experience.")).toBe("300 r0 true");
  expect(show("You have earned the title")).toBe("nil");
});

test("solo kills count down to the ding", () => {
  expect(shortText(kill(100), ctx(250))).toBe("Exp. 100 (5.0%, 2)");
  expect(shortText(kill(100), ctx(80))).toBe("Exp. 100 (5.0%, ding!)");
  expect(shortText(kill(100), ctx(undefined))).toBe("Exp. 100");
});

test("rested kills spend the pool before counting plain kills", () => {
  // After this kill: 300 left and 70 rested; 100, 70, then three plain kills of 50.
  expect(shortText(kill(100, 50), ctx(400, 120))).toBe("Exp. 100 (5.0%, 5)");
});

test("quest XP shows only its share of the level", () => {
  expect(shortText({ xp: 300, rested: 0, kill: false }, ctx(1000))).toBe("Exp. 300 (15%)");
});

finish();
