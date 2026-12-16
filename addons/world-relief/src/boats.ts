// Boats on the map. A ride gives a route's timing: your movement is matched to its timeline until only it fits.
import { unitPosition } from "@forever/kit/map";
import { readable } from "@forever/kit/secret";
import { BOATS } from "./boats-data";
import { db } from "./config";
import type { Entrance } from "./dungeons";
import { portName } from "./ports";
import { subFromWorld } from "./terrain";

type Boat = (typeof BOATS)[number];
/** Where in its loop a boat was (phase) at a server time, and the loop length as last measured. */
export interface Sailing {
  phase: number;
  at: number;
  period: number;
}

const NEAR = 40, FIT = 4, SURE = 30, MOVING = 5, SIZE = 28, STALE = 86400;
// GetServerTime counts whole seconds, so fractions come from GetTime.
let skew: number | undefined;
const now = () => GetTime() + (skew ??= GetServerTime() - GetTime());
const mod = (a: number, b: number) => ((a % b) + b) % b;
/** The shortest way from b to a around a loop. */
const apart = (a: number, b: number, loop: number) => mod(a - b + loop / 2, loop) - loop / 2;

/** Loop time at which the boat passes a point, for each stretch of its path close to it. */
function passes(boat: Boat, cont: number, north: number, west: number): number[] {
  const k = boat.keys;
  const found: number[] = [];
  for (let i = 4; i < k.length; i += 4) {
    if (k[i + 1] !== cont || k[i - 3] !== cont) continue;
    const dn = k[i + 2] - k[i - 2], dw = k[i + 3] - k[i - 1];
    const length = dn * dn + dw * dw;
    if (length === 0) continue;
    const f = math.max(0, math.min(1, ((north - k[i - 2]) * dn + (west - k[i - 1]) * dw) / length));
    if ((k[i - 2] + f * dn - north) ** 2 + (k[i - 1] + f * dw - west) ** 2 < NEAR * NEAR) found.push(k[i - 4] + f * (k[i] - k[i - 4]));
  }
  return found;
}

/** A route that still fits the ride: the loop time it implies less the clock, and for how many samples. */
interface Guess {
  boat: Boat;
  offset: number;
  hits: number;
}

let guesses: Guess[] = [];
let locked: number | undefined;
let last: [number, number, number, number] | undefined;

function save(g: Guess, time: number): void {
  const known = db.data.sailings[g.boat.path];
  let period = known?.period ?? g.boat.period;
  const phase = mod(g.offset + time, period);
  // A second ride within hours shows how far the loop time was out; anything larger is a restart.
  if (known && locked !== g.boat.path) {
    const gone = time - known.at;
    const out = apart(phase, mod(known.phase + gone, period), period);
    if (gone > 900 && gone < 21600 && math.abs(out) < 15) period -= out / (gone / period);
  }
  locked = g.boat.path;
  db.data.sailings[g.boat.path] = { phase, at: time, period };
}

/** Takes one position sample; call about once a second. */
export function listen(): void {
  const time = now();
  const [cont, north, west] = unitPosition("player");
  const was = last;
  last = cont === 0 || cont === 1 ? [time, cont, north, west] : undefined;
  if (!last || !was || was[1] !== cont || readable(UnitOnTaxi("player"), false) === true) return;
  if (math.sqrt((north - was[2]) ** 2 + (west - was[3]) ** 2) < MOVING * (time - was[0])) {
    guesses = [];
    locked = undefined;
    return;
  }
  const next: Guess[] = [];
  for (const boat of BOATS) {
    const period = db.data.sailings[boat.path]?.period ?? boat.period;
    for (const pass of passes(boat, cont, north, west)) {
      const offset = mod(pass - time, period);
      if (next.some((g) => g.boat === boat && math.abs(apart(g.offset, offset, period)) < FIT)) continue;
      const before = guesses.find((g) => g.boat === boat && math.abs(apart(g.offset, offset, period)) < FIT);
      next.push({ boat, offset, hits: (before?.hits ?? 0) + 1 });
    }
  }
  guesses = next;
  const sure = next.filter((g) => g.hits >= SURE);
  if (sure.length === 1) save(sure[0], time);
}

const marks: Record<number, Entrance> = {};

/** The boats on a continent whose timing is known, where they are now. */
export function boats(cont: number): Entrance[] {
  const list: Entrance[] = [];
  const time = now();
  for (const boat of BOATS) {
    const known = db.data.sailings[boat.path];
    if (!known) continue;
    const t = mod(known.phase + time - known.at, known.period);
    const k = boat.keys;
    let i = 4;
    while (i < k.length - 4 && k[i] < t) i += 4;
    if (k[i + 1] !== cont) continue;
    const span = k[i] - k[i - 4];
    const f = span > 0 && k[i - 3] === cont ? math.max(0, math.min(1, (t - k[i - 4]) / span)) : 1;
    const [x, y] = subFromWorld(k[i - 2] + f * (k[i + 2] - k[i - 2]), k[i - 1] + f * (k[i + 3] - k[i - 1]));
    const [, , port] = boat.stops.find(([arrive]) => arrive > t) ?? boat.stops[0];
    const mark = (marks[boat.path] ??= { x, y, name: "", about: "", atlas: "flightmasterferry", size: SIZE });
    mark.x = x;
    mark.y = y;
    mark.name = `Boat to ${portName(port - 1)}`;
    mark.about = time - known.at > STALE ? "Timed over a day ago, so it may be out" : "";
    list.push(mark);
  }
  return list;
}

let wait = 0;

/** True a few times a second while there is a boat to move. */
export function boatsTick(elapsed: number): boolean {
  wait -= elapsed;
  if (wait > 0) return false;
  wait = 0.2;
  return db.data.ports && BOATS.some((boat) => db.data.sailings[boat.path] !== undefined);
}
