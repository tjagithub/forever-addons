import { worldToMap } from "@forever/kit/map";
import type { Entrance } from "./dungeons";
import { PORTS } from "./ports-data";
import { subFromWorld } from "./terrain";

const ATLAS = "flightmasterferry";
const cache: Record<number, Entrance[]> = {};

export function portName(i: number): string {
  const p = PORTS[i];
  if (p.name !== "") return p.name;
  const [zone] = worldToMap(p.cont, p.north, p.west);
  return (zone !== undefined ? C_Map.GetMapInfo(zone)?.name : undefined) ?? "Harbour";
}

/** Ship stops on a continent, with where each ship sails in the tooltip line. */
export function ports(cont: number): Entrance[] {
  const done = cache[cont];
  if (done !== undefined) return done;
  const list: Entrance[] = [];
  for (let i = 0; i < PORTS.length; i++) {
    const p = PORTS[i];
    if (p.cont !== cont) continue;
    const [x, y] = subFromWorld(p.north, p.west);
    const to = p.to.map((j) => portName(j - 1)).join(", ");
    list.push({ x, y, name: portName(i), about: to === "" ? "" : `Ships to ${to}`, atlas: ATLAS, icon: "Interface\\TaxiFrame\\UI-Taxi-Icon-Green" });
  }
  cache[cont] = list;
  return list;
}
