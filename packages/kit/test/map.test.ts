import { formatCoords, getWaypoint, mapBounds, setWaypoint, unitPosition, unitZone, worldToMap } from "@forever/kit/map";
import { expect, finish, test } from "@forever/testing";

// A fake Eastern Kingdoms: Elwynn (1429) spans north 0..-1000 and west 0..-1000, and sits at
// u 0.4..0.5, v 0.6..0.7 on the continent map (1415), which the game itself can't place.
const ELWYNN = 1429;
const NORTHSHIRE = 425;
let waypoint: { uiMapID: number; position: { x: number; y: number } } | undefined;
let tracked = false;
const maps: Record<number, { mapID: number; name: string; mapType: number; parentMapID: number }> = {
  [1415]: { mapID: 1415, name: "Eastern Kingdoms", mapType: 2, parentMapID: 947 },
  [ELWYNN]: { mapID: ELWYNN, name: "Elwynn Forest", mapType: 3, parentMapID: 1415 },
  [NORTHSHIRE]: { mapID: NORTHSHIRE, name: "Northshire", mapType: 5, parentMapID: ELWYNN },
};
stub("CreateVector2D", (x: number, y: number) => ({ x, y }));
stub("UnitPosition", (unit: string) => (unit === "party1" ? makeSecret(5) : -250) as unknown as LuaMultiReturn<[number, number, number, number]>);
_G.UiMapPoint = { CreateFromCoordinates: (uiMapID: number, x: number, y: number) => ({ uiMapID, position: { x, y } }) };
_G.C_SuperTrack = { SetSuperTrackedUserWaypoint: (on: boolean) => (tracked = on) };
_G.C_Map = {
  GetWorldPosFromMapPos: (id: number, p: { x: number; y: number }) => {
    if (id !== ELWYNN) return $multi();
    return $multi(0, { x: -1000 * p.y, y: -1000 * p.x });
  },
  GetMapRectOnMap: (id: number) => {
    if (id !== ELWYNN) return $multi();
    return $multi(0.4, 0.5, 0.6, 0.7);
  },
  GetMapInfoAtPosition: (_id: number, u: number, v: number) => (u >= 0.4 && u <= 0.5 && v >= 0.6 && v <= 0.7 ? maps[NORTHSHIRE] : undefined),
  GetMapChildrenInfo: () => [maps[ELWYNN]],
  GetMapInfo: (id: number) => maps[id],
  GetBestMapForUnit: () => NORTHSHIRE,
  CanSetUserWaypointOnMap: (id: number) => id === ELWYNN,
  SetUserWaypoint: (p: typeof waypoint) => (waypoint = p),
  GetUserWaypoint: () => waypoint,
};

test("mapBounds reads a zone's corners from the game", () => {
  const [instance, n0, w0, n1, w1] = mapBounds(ELWYNN);
  expect(instance).toBe(0);
  expect(n0 === 0 && w0 === 0 && n1 === -1000 && w1 === -1000).toBe(true);
  const [none] = mapBounds(1415);
  expect(none).toBe(undefined);
});

test("worldToMap finds the zone through a continent placed by its zones", () => {
  const [zone, u, v] = worldToMap(0, -250, -500);
  expect(zone).toBe(ELWYNN);
  expect(u).toBe(0.5);
  expect(v).toBe(0.25);
  const [off] = worldToMap(0, 5000, 0);
  const [other] = worldToMap(1, -250, -500);
  expect(off).toBe(undefined);
  expect(other).toBe(undefined);
});

test("unitZone walks up from a micro map to its zone", () => {
  expect(unitZone()).toBe(ELWYNN);
});

test("unitPosition hides secret positions", () => {
  const [instance] = unitPosition("party1");
  expect(instance).toBe(undefined);
});

test("formatCoords writes the world map's percentages", () => {
  expect(formatCoords(ELWYNN, 0.412, 0.6583)).toBe("Elwynn Forest  41.2, 65.8");
});

test("setWaypoint sets and tracks the game's waypoint where it is allowed", () => {
  expect(setWaypoint(1415, 0.5, 0.5)).toBe(false);
  expect(setWaypoint(ELWYNN, 0.25, 0.75)).toBe(true);
  expect(tracked).toBe(true);
  const [id, u, v] = getWaypoint();
  expect(id === ELWYNN && u === 0.25 && v === 0.75).toBe(true);
});

finish();
