import { EFFORT } from "./drops-data";
import { numbers } from "./packed";
import { correction, ownRate } from "./tally";
import { extraItems, itemName, objective } from "./wanted";

// Average kills still to go at the best mob.
const AVOID = 40;
const SLOW = 25;

/** How many of an item the quest still needs; count when it isn't in the log or the name isn't cached. */
function left(quest: number, item: number, count: number): number {
  if (!C_QuestLog.IsOnQuest(quest)) return count;
  if (C_QuestLog.IsComplete(quest)) return 0;
  const o = objective(quest, itemName(item));
  if (o === undefined) return count;
  return o.finished ? 0 : o.numRequired - o.numFulfilled;
}

interface Grind { need: number; rate: number }

/** What is left to farm of a quest: item ID to the number needed and the drops per kill, corrected by your own. */
export function grinds(quest: number): Record<number, Grind> {
  const out: Record<number, Grind> = {};
  const n = numbers((EFFORT[quest] as string | undefined) ?? "");
  for (let i = 0; i < n.length; i += 3) {
    const need = left(quest, n[i], n[i + 1]);
    if (need > 0) out[n[i]] = { need, rate: (n[i + 2] / 100) * correction(n[i]) };
  }
  for (const item of extraItems(quest)) {
    const need = left(quest, item, 0);
    const rate = ownRate(item);
    if (need > 0 && rate !== undefined) out[item] = { need, rate };
  }
  return out;
}

const average = (g: Grind): number => math.max(g.need / g.rate, 1);

/** Kills needed by the luckiest tenth, on average, and by all but the unluckiest tenth. */
export function spread(g: Grind): LuaMultiReturn<[number, number, number]> {
  // Mobs that drop stacks count as one drop per kill of a smaller need.
  const p = math.min(g.rate, 1);
  const need = math.ceil(g.need / math.max(g.rate, 1));
  let chance = p ** need;
  let done = chance;
  let low: number | undefined;
  let kills = need;
  // chance: the last item drops on exactly this kill. done: it has dropped by now.
  while (done < 0.9 && kills < 5000) {
    if (low === undefined && done >= 0.1) low = kills;
    chance *= (kills / (kills - need + 1)) * (1 - p);
    done += chance;
    kills++;
  }
  return $multi(low ?? kills, math.floor(average(g) + 0.5), kills);
}

/** "~12 kills (9-16)": the average, then what a lucky and an unlucky player need. */
export function killsText(g: Grind): string {
  const [low, mid, high] = spread(g);
  const range = low === high ? "" : string.format(" (|cff40c040%d|r-|cffe06040%d|r)", low, high);
  return string.format("|cffffffff~%d %s|r%s", mid, mid === 1 ? "kill" : "kills", range);
}

/** Average kills still to go for the slowest item. Kills already made don't count, however unlucky. */
export function killsToGo(quest: number): number {
  let most = 0;
  for (const [, g] of pairs(grinds(quest))) most = math.max(most, average(g));
  return math.floor(most + 0.5);
}

export const tooLong = (quest: number): boolean => killsToGo(quest) >= AVOID;

/** "(avoid)", "(abandon)" once the quest is in the log, or "(slow)". */
export function verdict(quest: number): string | undefined {
  if (tooLong(quest)) return C_QuestLog.IsOnQuest(quest) ? "|cffe02020(abandon)|r" : "|cffe02020(avoid)|r";
  return killsToGo(quest) >= SLOW ? "|cffd07000(slow)|r" : undefined;
}
