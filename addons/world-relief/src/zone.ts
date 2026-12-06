import { mapBounds, mapToWorld, unitZone } from "@forever/kit/map";
import { subFromWorld } from "./terrain";

/** The player's zone as a sub-unit rectangle, from the map's world corners; undefined outside a zone. */
export const zone = { known: false, id: 0, cont: 0, x0: 0, y0: 0, x1: 0, y1: 0, name: "" };

export function refreshZone(): void {
  zone.known = false;
  const id = unitZone();
  if (id === undefined) return;
  const [cont, n0, w0, n1, w1] = mapBounds(id);
  if (cont !== 0 && cont !== 1) return;
  const [ax, ay] = subFromWorld(n0, w0);
  const [bx, by] = subFromWorld(n1, w1);
  zone.known = true;
  zone.id = id;
  zone.cont = cont;
  zone.x0 = math.min(ax, bx);
  zone.x1 = math.max(ax, bx);
  zone.y0 = math.min(ay, by);
  zone.y1 = math.max(ay, by);
  zone.name = C_Map.GetMapInfo(id)?.name ?? "";
}

/** A map point as a continent and sub-unit point. */
/** The game's Vector2D, which the generated types leave as any: a method call that returns x and y. */
export interface MapVector {
  GetXY(this: MapVector): LuaMultiReturn<[number, number]>;
}

export function mapToSub(mapID: number, u: number, v: number): LuaMultiReturn<[number | undefined, number, number]> {
  const [cont, north, west] = mapToWorld(mapID, u, v);
  if (cont === undefined) return $multi(undefined, 0, 0);
  const [x, y] = subFromWorld(north, west);
  return $multi(cont, x, y);
}
