import { store } from "@forever/kit/store";
import { DROPS } from "./drops-data";
import { numbers } from "./packed";

export interface Count { kills: number; drops: number }
interface Saved {
  /** Creature ID to item ID to corpses seen while a quest needed the item, and how many had it. */
  mobs: Record<number, Record<number, Count>>;
  /** Quest ID to the items it turned out to need that the database lacks. */
  quests: Record<number, number[]>;
}

// How many expected drops weigh as much as the database's estimate. Lower, and a few dry kills condemn a quest.
const TRUST = 8;
// Kills before a rate with no estimate behind it is worth using.
const ENOUGH = 10;

const saved = store<Saved>("SpawnInfoDB", { mobs: {}, quests: {} });

export const counted = (creature: number): Record<number, Count> =>
  (saved.data.mobs[creature] as Record<number, Count> | undefined) ?? {};

export const learnedItems = (quest: number): number[] => (saved.data.quests[quest] as number[] | undefined) ?? [];

/** Counts one corpse. */
export function add(creature: number, item: number, dropped: boolean): void {
  const items = counted(creature);
  const c = (items[item] as Count | undefined) ?? { kills: 0, drops: 0 };
  c.kills += 1;
  if (dropped) c.drops += 1;
  items[item] = c;
  saved.data.mobs[creature] = items;
}

/** Starts counting a drop the database lacks. This first one is left out, as it is the reason for counting. */
export function learn(creature: number, item: number, quest: number, known: boolean): void {
  const items = counted(creature);
  items[item] = { kills: 0, drops: 0 };
  saved.data.mobs[creature] = items;
  if (!known) saved.data.quests[quest] = [...learnedItems(quest), item];
}

function estimate(creature: number, item: number): number | undefined {
  const n = numbers((DROPS[creature] as string | undefined) ?? "");
  for (let i = 0; i < n.length; i += 2) if (n[i] === item) return n[i + 1] / 100;
  return undefined;
}

/** Your corpses and drops of an item over all creatures. */
export function total(item: number): Count {
  const sum: Count = { kills: 0, drops: 0 };
  for (const [, items] of pairs(saved.data.mobs)) {
    const c = items[item] as Count | undefined;
    if (c === undefined) continue;
    sum.kills += c.kills;
    sum.drops += c.drops;
  }
  return sum;
}

/** What to multiply the estimates for an item by, given your drops so far: 1 without any, your own rate after many. */
export function correction(item: number): number {
  let expected = TRUST;
  let got = TRUST;
  for (const [creature, items] of pairs(saved.data.mobs)) {
    const c = items[item] as Count | undefined;
    const p = c === undefined ? undefined : estimate(creature, item);
    if (c === undefined || p === undefined) continue;
    expected += c.kills * p;
    got += c.drops;
  }
  return got / expected;
}

/** Your own rate for an item without an estimate, held back a little so that a dry start isn't 0%. */
export function ownRate(item: number): number | undefined {
  const c = total(item);
  return c.kills >= ENOUGH ? (c.drops + 1) / (c.kills + 4) : undefined;
}

/** "yours 19% (31/163)", or nothing before the first corpse. */
export function yours(c: Count | undefined): string {
  if (c === undefined || c.kills === 0) return "";
  return string.format(" |cff80c8ffyours %d%% (%d/%d)|r", math.floor((c.drops / c.kills) * 100 + 0.5), c.drops, c.kills);
}
