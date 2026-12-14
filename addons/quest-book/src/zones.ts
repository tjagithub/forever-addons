import { continentZones, setWaypoint } from "@forever/kit/map";
import type { Chain, Quests } from "./graph";
import type { Lib } from "./questie";

// Classic's negative quest sorts: classes, professions and events.
const SORTS: Record<number, string | undefined> = {
  [-22]: "Seasonal", [-24]: "Herbalism", [-25]: "Battlegrounds", [-61]: "Warlock", [-81]: "Warrior", [-82]: "Shaman",
  [-101]: "Fishing", [-121]: "Blacksmithing", [-141]: "Paladin", [-161]: "Mage", [-162]: "Rogue", [-181]: "Alchemy",
  [-182]: "Leatherworking", [-201]: "Engineering", [-261]: "Hunter", [-262]: "Priest", [-263]: "Druid",
  [-264]: "Tailoring", [-304]: "Cooking", [-324]: "First Aid",
};

export function zoneName(zone: number): string {
  if (zone > 0) return C_Map.GetAreaInfo(zone) ?? "Other";
  return SORTS[zone] ?? "Other";
}

export interface Zone { name: string; chains: Chain[]; ids: number[] }

/** Zones by name; a chain is listed in every zone it passes through. */
export function byZone(quests: Quests, all: Chain[]): Zone[] {
  const zones: Record<string, Zone | undefined> = {};
  const out: Zone[] = [];
  for (const chain of all) {
    const here: Record<string, boolean> = {};
    for (const id of chain.ids) {
      const name = zoneName(quests[id]!.zone);
      let zone = zones[name];
      if (zone === undefined) {
        zone = zones[name] = { name, chains: [], ids: [] };
        out.push(zone);
      }
      zone.ids.push(id);
      if (here[name]) continue;
      here[name] = true;
      zone.chains.push(chain);
    }
  }
  table.sort(out, (a, b) => a.name < b.name);
  return out;
}

let maps: Record<string, number> | undefined;

/** The map for a QuestieDB area, matched by name. */
function mapFor(area: number): number | undefined {
  if (maps === undefined) {
    maps = {};
    for (const cont of [0, 1])
      for (const id of continentZones(cont)) {
        const name = C_Map.GetMapInfo(id)?.name;
        if (name !== undefined) maps[name] = id;
      }
  }
  return maps[C_Map.GetAreaInfo(area) ?? ""];
}

/** Sets a waypoint on the first NPC in `npcs` with a known spawn; returns its name. */
export function pinNpc(lib: Lib, npcs: number[]): string | undefined {
  for (const npc of npcs) {
    const spawns = lib.Npc.spawns(npc);
    if (spawns === undefined) continue;
    for (const [area, points] of pairs(spawns)) {
      const map = mapFor(area);
      const p = points[0];
      if (map !== undefined && p !== undefined && p[0] >= 0 && setWaypoint(map, p[0] / 100, p[1] / 100)) return lib.Npc.name(npc);
    }
  }
  return undefined;
}
