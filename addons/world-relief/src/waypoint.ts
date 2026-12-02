import { formatCoords, getWaypoint, setWaypoint as setMapWaypoint, worldToMap } from "@forever/kit/map";
import { player } from "./player";
import { worldFromSub, YARDS_PER_SUB } from "./terrain";
import { mapToSub } from "./zone";

/** The game's own user waypoint (the one the world map sets), as a sub-unit point. */
export const waypoint = { known: false, cont: 0, x: 0, y: 0 };

export function refreshWaypoint(): void {
  waypoint.known = false;
  const [mapID, u, v] = getWaypoint();
  if (mapID === undefined) return;
  const [cont, x, y] = mapToSub(mapID, u, v);
  if (cont !== 0 && cont !== 1) return;
  waypoint.known = true;
  waypoint.cont = cont;
  waypoint.x = x;
  waypoint.y = y;
}

/** Sets and tracks the game's waypoint at a ground point; returns why not when it can't. */
export function setWaypoint(cont: number, x: number, y: number): string | undefined {
  const [north, west] = worldFromSub(x, y);
  const [mapID, u, v] = worldToMap(cont, north, west);
  if (mapID === undefined) return "no zone there";
  if (!setMapWaypoint(mapID, u, v)) return `the game allows no waypoint in ${C_Map.GetMapInfo(mapID)?.name ?? mapID}`;
  return undefined;
}

/** Yards from the player to the waypoint, when both are on the same continent. */
export function waypointYards(): number | undefined {
  if (!waypoint.known || !player.known || player.cont !== waypoint.cont) return undefined;
  return math.sqrt((waypoint.x - player.x) ** 2 + (waypoint.y - player.y) ** 2) * YARDS_PER_SUB;
}

/** "Zone 41.2, 65.8" for a ground point. */
export function describePoint(cont: number, x: number, y: number): string | undefined {
  const [north, west] = worldFromSub(x, y);
  const [mapID, u, v] = worldToMap(cont, north, west);
  return mapID === undefined ? undefined : formatCoords(mapID, u, v);
}
