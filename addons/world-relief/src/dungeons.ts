import { continentZones } from "@forever/kit/map";
import { mapToSub, type MapVector } from "./zone";

export interface Entrance {
  x: number;
  y: number;
  name: string;
  about: string;
  atlas: string;
  /** Texture used when the atlas is missing; the skull by default. */
  icon?: string;
  size?: number;
}

let cache: Record<number, Entrance[]> = {};

/** Forgets the read entrances, so the next look asks the zone maps again. */
export function refreshEntrances(): void {
  cache = {};
}

/** Dungeon and raid entrances on a continent, read from each zone's map once until refreshEntrances. */
export function entrances(cont: number): Entrance[] {
  const done = cache[cont];
  if (done !== undefined) return done;
  const list: Entrance[] = [];
  const seen: Record<string, true> = {};
  for (const mapID of continentZones(cont)) {
    for (const e of C_EncounterJournal.GetDungeonEntrancesForMap(mapID) ?? []) {
      const [u, v] = (e.position as MapVector).GetXY();
      const [c, x, y] = mapToSub(mapID, u, v);
      const key = `${e.name}:${math.floor(x)}:${math.floor(y)}`;
      if (c !== cont || seen[key]) continue;
      seen[key] = true;
      list.push({ x, y, name: e.name, about: e.description, atlas: e.atlasName });
    }
  }
  cache[cont] = list;
  return list;
}
