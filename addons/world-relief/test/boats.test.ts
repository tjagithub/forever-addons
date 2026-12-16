import { expect, finish, test } from "@forever/testing";
import { boats, listen } from "../src/boats";
import { BOATS } from "../src/boats-data";
import { db } from "../src/config";

const g = _G as unknown as Record<string, unknown>;
let clock = 1000;
let spot = [0, 0, 1];
g["GetTime"] = () => clock;
g["GetServerTime"] = () => 500000 + clock;
g["UnitOnTaxi"] = () => false;
g["UnitPosition"] = () => $multi(spot[0], spot[1], 0, spot[2]);

const boat = BOATS.find((b) => b.path === 293)!;

/** Puts the player where the boat is t seconds into its loop. */
function aboard(t: number): void {
  const k = boat.keys;
  let i = 4;
  while (i < k.length - 4 && k[i] < t) i += 4;
  const f = (t - k[i - 4]) / math.max(0.1, k[i] - k[i - 4]);
  spot = [k[i - 2] + f * (k[i + 2] - k[i - 2]), k[i - 1] + f * (k[i + 3] - k[i - 1]), k[i + 1]];
}

test("shows no boat before a ride", () => {
  expect(boats(1).length).toBe(0);
});

test("learns a route's timing from a ride", () => {
  for (let t = 75; t <= 135; t++) {
    clock = 1000 + t;
    aboard(t);
    listen();
  }
  const known = db.data.sailings[293];
  const t = (known.phase + 500000 + clock - known.at) % known.period;
  expect(math.abs(t - 135) < 2).toBe(true);
  expect(boats(1).length).toBe(1);
});

test("keeps the boat moving after the ride", () => {
  const before = boats(1)[0].x;
  const y = boats(1)[0].y;
  clock += 20;
  const after = boats(1)[0];
  expect(math.abs(after.x - before) + math.abs(after.y - y) > 0).toBe(true);
});

finish();
