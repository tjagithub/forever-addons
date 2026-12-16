import { formatCoords, unitPosition, worldToMap } from "@forever/kit/map";
import { completedQuests, questXP, turnInSpots, xpPct } from "@forever/kit/quest";
import { addTeleports, type Graph, type Hop, type Place, plan, travelGraph } from "@forever/travel";
import { db } from "./config";

const RUN_SPEED = 7;
const MERGE = 15;
export const settings: { speed?: number } = {};

export interface Quest { id: number; title: string; pct: number }
export interface Stop { place: Place; quests: Quest[]; legs: Hop[]; secs: number; pct: number }
export interface Trip { g: Graph; stops: Stop[]; lost: Quest[]; skipped: Quest[]; speed: number; walk: string; horde: boolean }

/** "3.2%" below 10, "14%" above. */
export const pctLabel = (p: number) => (p < 10 ? string.format("%.1f%%", p) : string.format("%d%%", math.floor(p + 0.5)));

export const clock = (secs: number) => string.format("%d:%02d", math.floor(secs / 60), math.floor(secs % 60));

/** Flight masters the character has found, or undefined when the game won't say. */
function knownNodes(): Record<number, boolean> | undefined {
  const known: Record<number, boolean> = {};
  let any = false;
  for (const map of [1414, 1415])
    for (const n of C_TaxiMap.GetTaxiNodesForMap(map) ?? []) {
      any = true;
      if (!n.isUndiscovered) known[n.nodeID] = true;
    }
  return any ? known : undefined;
}

/** Aquatic Form swims half as fast again. */
const AQUATIC_FORM = 1066;

/** Druid forms that outrun a walk, best first. Speed buffs don't stack; the largest one counts. */
const FORMS: [needs: number[], mult: number, name: string][] = [
  [[783], 1.4, "Travel Form"],
  [[768, 24866], 1.3, "Cat Form"], // Feline Swiftness rank 2, then rank 1
  [[768, 17002], 1.15, "Cat Form"],
];

const knowsAll = (ids: number[]) => {
  for (const id of ids) if (!C_SpellBook.IsSpellKnown(id)) return false;
  return true;
};

/** Yards a second on foot and what to call it: the best form known, or a mount when you're on one. */
function groundSpeed(): [number, string] {
  if (settings.speed !== undefined) return [settings.speed, "Walk"];
  let speed = RUN_SPEED, how = "Walk";
  for (const [needs, mult, name] of FORMS)
    if (knowsAll(needs)) {
      [speed, how] = [RUN_SPEED * mult, name];
      break;
    }
  const [, now] = GetUnitSpeed("player");
  if (IsMounted() && !issecretvalue(now) && now > speed) [speed, how] = [now, "Ride"];
  return [speed, how];
}

/** The completed quests as one string, to tell when the plan is stale. */
export function completedKey(skip?: Record<number, boolean>): string {
  const ids: number[] = [];
  for (const [id] of pairs(completedQuests(skip))) ids.push(id);
  ids.sort((a, b) => a - b);
  return ids.join(",");
}

export function where(p: Place): string {
  const [zone, u, v] = worldToMap(p.cont, p.north, p.west);
  return zone === undefined ? p.name : formatCoords(zone, u, v);
}

export function hopText(t: Trip, h: Hop): string {
  const to = t.g.places[h.to].name;
  return h.kind === "walk" ? t.walk : h.kind === "fly" ? "Fly to " + to : h.kind === "port" ? "Teleport: " + to : "Boat: " + to;
}

/** The quickest round of completed quests from where the player stands, or why there is none. */
export function planTrip(skip?: Record<number, boolean>): Trip | string {
  const quests = completedQuests(skip);
  const spots = turnInSpots(quests);
  const [cont, north, west] = unitPosition("player");
  if (cont === undefined) return "Can't see where you are (in an instance?).";
  const [faction] = UnitFactionGroup("player");
  const g = travelGraph(faction === "Horde" ? 2 : 1, knownNodes());
  const start = g.add({ cont, north, west, name: "You" });
  addTeleports(g);
  if (C_SpellBook.IsSpellKnown(AQUATIC_FORM)) g.swim *= 1.5;
  const levelling = !GameRulesUtil.IsPlayerAtEffectiveMaxLevel();

  // Quests handed in at the same spot share one stop.
  const stops: number[] = [], groups: Quest[][] = [], lost: Quest[] = [], skipped: Quest[] = [];
  for (const [id, title] of pairs(quests)) {
    const q: Quest = { id, title, pct: xpPct(questXP(id)) };
    const p = spots[id];
    if (levelling && q.pct < db.data.minPct) skipped.push(q);
    else if (p === undefined) lost.push(q);
    else {
      let s = stops.findIndex((i) => g.places[i].cont === p.cont && math.abs(g.places[i].north - p.north) + math.abs(g.places[i].west - p.west) < MERGE);
      if (s < 0) {
        s = stops.push(g.add({ ...p, name: title })) - 1;
        groups.push([]);
      }
      groups[s].push(q);
    }
  }
  const [speed, walk] = groundSpeed();
  const p = plan(g, start, stops, speed);
  const ordered = p.order.map((s, n): Stop => {
    let pct = 0;
    for (const q of groups[s]) pct += q.pct;
    return { place: g.places[stops[s]], quests: groups[s], legs: p.legs[n], secs: p.secs[n], pct };
  });
  return { g, stops: ordered, lost, skipped, speed, walk, horde: faction === "Horde" };
}

/** The plan as chat lines. */
export function printTrip(say: (msg: string) => void): void {
  const t = planTrip();
  if (typeof t === "string") return say(t);
  const names = (qs: Quest[]) => qs.map((q) => q.title).join(", ");
  if (t.stops.length === 0) return say(t.lost.length > 0 ? "no turn-in locations for: " + names(t.lost) : "no completed quests.");
  let total = 0, count = 0, pct = 0;
  for (const s of t.stops) {
    total += s.secs;
    count += s.quests.length;
    pct += s.pct;
  }
  say(string.format("%d quests at %d stops for %s of a level, about %s (%s at %.1f yd/s).", count, t.stops.length, pctLabel(pct), clock(total), t.walk, t.speed));
  t.stops.forEach((s, n) => {
    const titles = s.quests.map((q) => q.title).join(", ");
    if (s.secs === math.huge) return print(string.format("%d. %s: can't get there", n + 1, titles));
    print(string.format("%d. %s: %s  (+%s, %s XP)", n + 1, where(s.place), titles, clock(s.secs), pctLabel(s.pct)));
    if (s.legs.length > 1 || s.legs[0]?.kind !== "walk") print("     " + s.legs.map((h) => hopText(t, h) + " " + clock(h.secs)).join(", "));
  });
  if (t.lost.length > 0) say("no location for: " + names(t.lost));
  if (t.skipped.length > 0) say(string.format("skipped under %s: %s", pctLabel(db.data.minPct), names(t.skipped)));
}
