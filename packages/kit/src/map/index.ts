// World and map positions on Forever. World points are an instance id plus yards north and west,
// the game's own axes; map points are a uiMapID plus u, v from 0 to 1 (the world map's coordinates / 100).

/** Forever keeps the Classic uiMapIDs: continent instance id to its continent map. */
export const CONTINENT_MAPS: Record<number, number> = { [0]: 1415, [1]: 1414 };
export const WORLD_MAP = 947;

type Point = LuaMultiReturn<[number | undefined, number, number]>;

/** The corners of a map, read once: instance, then north and west at (0,0) and at (1,1). */
const bounds: Record<number, number[]> = {};
const zoneLists: Record<number, number[]> = {};

function none(): Point {
  return $multi(undefined, 0, 0);
}

/** A unit's world position; undefined when the game hides it (secret, or not given in instances). */
export function unitPosition(unit: string): Point {
  const [north, west, , instance] = UnitPosition(unit);
  if (north === undefined || instance === undefined || issecretvalue(north) || issecretvalue(west) || issecretvalue(instance)) return none();
  return $multi(instance, north, west);
}

/** A map point in the world. Works on zone and city maps; Forever's continent maps may give nothing. */
export function mapToWorld(mapID: number, u: number, v: number): Point {
  const [instance, pos] = C_Map.GetWorldPosFromMapPos(mapID, CreateVector2D(u, v));
  if (instance === undefined || pos === undefined) return none();
  return $multi(instance, pos.x as number, pos.y as number);
}

/** A map's corners as instance, north and west at (0,0), north and west at (1,1); undefined if it has no place in the world. */
export function mapBounds(mapID: number): LuaMultiReturn<[number | undefined, number, number, number, number]> {
  let b = bounds[mapID];
  if (b === undefined) {
    const [instance, n0, w0] = mapToWorld(mapID, 0, 0);
    const [, n1, w1] = mapToWorld(mapID, 1, 1);
    if (instance === undefined || n0 === n1 || w0 === w1) return $multi(undefined, 0, 0, 0, 0);
    b = [instance, n0, w0, n1, w1];
    bounds[mapID] = b;
  }
  return $multi(b[0], b[1], b[2], b[3], b[4]);
}

/** The zone a map belongs to: itself for a zone or city, else the nearest zone above it (micro maps, floors). */
export function zoneOf(mapID: number): number | undefined {
  let info = C_Map.GetMapInfo(mapID);
  while (info !== undefined && info.mapType > Enum.UIMapType.Zone && info.parentMapID) info = C_Map.GetMapInfo(info.parentMapID);
  return info !== undefined && info.mapType === Enum.UIMapType.Zone ? info.mapID : undefined;
}

/** The zone a unit is in; undefined in instances and between continents. */
export function unitZone(unit = "player"): number | undefined {
  const id = C_Map.GetBestMapForUnit(unit);
  return id === undefined ? undefined : zoneOf(id);
}

/** Every zone and city map on a continent (by instance id), read once it is known. */
export function continentZones(instance: number): number[] {
  let list = zoneLists[instance];
  if (list === undefined) {
    list = [];
    for (const info of C_Map.GetMapChildrenInfo(CONTINENT_MAPS[instance] ?? 0, Enum.UIMapType.Zone, true) ?? []) {
      const [i] = mapToWorld(info.mapID, 0.5, 0.5);
      if (i === instance) list.push(info.mapID);
    }
    if (list.length > 0) zoneLists[instance] = list;
  }
  return list;
}

/** The continent map's corners in the world, from one of its zones placed both in the world and on it. */
function continentBounds(instance: number, contMap: number): number[] | undefined {
  const known = bounds[contMap];
  if (known !== undefined) return known;
  for (const id of continentZones(instance)) {
    const [i, zn0, zw0, zn1, zw1] = mapBounds(id);
    const [l, r, t, b] = C_Map.GetMapRectOnMap(id, contMap);
    if (i === undefined || l === undefined || r === undefined || t === undefined || b === undefined || !(r > l) || !(b > t)) continue;
    const sw = (zw1 - zw0) / (r - l);
    const sn = (zn1 - zn0) / (b - t);
    const c = [instance, zn0 - t * sn, zw0 - l * sw, zn0 + (1 - t) * sn, zw0 + (1 - l) * sw];
    bounds[contMap] = c;
    return c;
  }
  const [i, n0, w0, n1, w1] = mapBounds(contMap);
  return i === undefined ? undefined : [i, n0, w0, n1, w1];
}

/** The zone (or city) at a world point and its u, v there; undefined off every zone. */
export function worldToMap(instance: number, north: number, west: number): Point {
  const contMap = CONTINENT_MAPS[instance];
  const c = contMap === undefined ? undefined : continentBounds(instance, contMap);
  if (contMap === undefined || c === undefined) return none();
  const cu = (west - c[2]) / (c[4] - c[2]);
  const cv = (north - c[1]) / (c[3] - c[1]);
  if (!(cu >= 0 && cu <= 1 && cv >= 0 && cv <= 1)) return none();
  const info = C_Map.GetMapInfoAtPosition(contMap, cu, cv);
  const zone = info === undefined ? undefined : zoneOf(info.mapID);
  if (zone === undefined) return none();
  const [i, n0, w0, n1, w1] = mapBounds(zone);
  if (i === undefined) return none();
  return $multi(zone, (west - w0) / (w1 - w0), (north - n0) / (n1 - n0));
}

/** "Elwynn Forest  41.2, 65.8", as the world map writes a point. */
export function formatCoords(mapID: number, u: number, v: number): string {
  return string.format("%s  %.1f, %.1f", C_Map.GetMapInfo(mapID)?.name ?? "", u * 100, v * 100);
}

/** Sets the game's waypoint (the world map's pin) and by default tracks it, so its in-world marker shows. */
export function setWaypoint(mapID: number, u: number, v: number, track = true): boolean {
  if (!C_Map.CanSetUserWaypointOnMap(mapID)) return false;
  C_Map.SetUserWaypoint(_G["UiMapPoint"].CreateFromCoordinates(mapID, u, v));
  if (track) C_SuperTrack.SetSuperTrackedUserWaypoint(true);
  return true;
}

export function clearWaypoint(): void {
  C_Map.ClearUserWaypoint();
}

/** The game's waypoint as a map point; undefined when none is set. USER_WAYPOINT_UPDATED says when it changes. */
export function getWaypoint(): Point {
  const point = C_Map.GetUserWaypoint();
  if (point === undefined) return none();
  return $multi(point.uiMapID as number, point.position.x as number, point.position.y as number);
}
