import { expect, finish, test } from "@forever/testing";
import { NODES } from "../src/data";
import { bestOrder, type Graph, plan, shortest, travelGraph } from "../src/route";

function node(name: string): [number, number, number] {
  for (const [, n] of pairs(NODES)) if (n[4] === name) return [n[0], n[1], n[2]];
  throw "no node " + name;
}
function near(g: Graph, name: string, yd: number, label = name): number {
  const [cont, north, west] = node(name);
  return g.add({ cont, north: north + yd, west, name: label });
}
function show(g: Graph, start: number, stops: number[], speed: number): string[] {
  const p = plan(g, start, stops, speed);
  return p.order.map((s, n) => {
    const legs = p.legs[n].map((h) => h.kind + ":" + g.places[h.to].name + ":" + math.floor(h.secs)).join(" > ");
    io.write("    " + g.places[stops[s]].name + "  " + legs + "\n");
    return g.places[stops[s]].name;
  });
}

test("bestOrder walks a line from one end", () => {
  const xs = [0, 10, 5, 20, 3];
  const d = xs.map((a) => xs.map((b) => math.abs(a - b)));
  expect(bestOrder(d).map((i) => xs[i]).join(",")).toBe("3,5,10,20");
});

test("bestOrder falls back to greedy past 12 points and still finds the line", () => {
  const xs = [0, 7, 3, 11, 1, 14, 9, 2, 13, 5, 12, 6, 4, 8, 10];
  const d = xs.map((a) => xs.map((b) => math.abs(a - b)));
  expect(bestOrder(d).map((i) => xs[i]).join(",")).toBe("1,2,3,4,5,6,7,8,9,10,11,12,13,14");
});

test("Alliance from Stormwind: Westfall, Redridge and Menethil by air", () => {
  const g = travelGraph(1);
  const start = near(g, "Stormwind, Elwynn", 20, "you");
  const stops = [near(g, "Sentinel Hill, Westfall", 60), near(g, "Lakeshire, Redridge", -80), near(g, "Menethil Harbor, Wetlands", 100)];
  expect(show(g, start, stops, 7).length).toBe(3);
});

test("Alliance from Menethil to Auberdine takes the boat", () => {
  const g = travelGraph(1);
  const start = near(g, "Menethil Harbor, Wetlands", 50, "you");
  const stop = near(g, "Auberdine, Darkshore", 40);
  const p = plan(g, start, [stop], 7);
  show(g, start, [stop], 7);
  expect(p.legs[0].some((h) => h.kind === "boat")).toBe(true);
});

test("A druid in Stormwind teleports to Moonglade, then walks or flies on", () => {
  const g = travelGraph(1);
  const start = near(g, "Stormwind, Elwynn", 20, "you");
  g.teleport(g.add({ cont: 1, north: 7991.88, west: -2679.84, name: "Moonglade" }), 10);
  const stop = near(g, "Nighthaven, Moonglade", 30);
  const p = plan(g, start, [stop], 7);
  show(g, start, [stop], 7);
  expect(p.legs[0][0].kind).toBe("port");
  expect(p.secs[0] < 90).toBe(true);
});

test("Thunder Bluff to the Crossroads on foot follows the baked walk, elevator included", () => {
  const g = travelGraph(2);
  const tb = g.places.findIndex((p) => p.name === "Thunder Bluff, Mulgore");
  const xr = g.places.findIndex((p) => p.name === "Crossroads, The Barrens");
  const line = math.sqrt((g.places[tb].north - g.places[xr].north) ** 2 + (g.places[tb].west - g.places[xr].west) ** 2);
  g.edges[tb] = [];
  const t = shortest(g, tb, 7).secs[xr];
  expect(t > (1.1 * line) / 7).toBe(true);
  expect(t < (3 * line) / 7).toBe(true);
});

test("Aquatic Form makes a swim shorter", () => {
  const g = travelGraph(1);
  const a = g.places.findIndex((p) => p.name === "Rut'theran Village, Teldrassil");
  const b = g.places.findIndex((p) => p.name === "Auberdine, Darkshore");
  for (const e of g.edges) e.splice(0, e.length);
  const slow = shortest(g, a, 7).secs[b];
  g.swim = 4.72 * 1.5;
  expect(shortest(g, a, 7).secs[b] < slow).toBe(true);
});

test("Horde can't use Alliance flight masters", () => {
  const g = travelGraph(2);
  for (const p of g.places) expect(p.name === "Stormwind, Elwynn").toBe(false);
});

finish();
