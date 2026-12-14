import type { Hub } from "./board";
import type { Lib } from "./questie";

// Givers within this many map percent of each other share a hub.
const NEAR = 6;

interface Spot extends Hub { area: number; x: number; y: number }

/** Groups quests by givers who stand close together; the hub is named after the first one met. */
export function hubs(lib: Lib): (this: void, id: number) => Hub {
  const spots: Spot[] = [];
  const elsewhere: Hub = { key: 0, name: "Elsewhere" };
  return (id) => {
    const npc = (lib.Quest.startedBy(id)?.[0] as number[] | undefined)?.[0];
    const spawns = npc === undefined ? undefined : lib.Npc.spawns(npc);
    if (npc === undefined || spawns === undefined) return elsewhere;
    for (const [area, points] of pairs(spawns)) {
      const p = points[0];
      if (p === undefined || p[0] < 0) continue;
      for (const s of spots) if (s.area === area && (s.x - p[0]) ** 2 + (s.y - p[1]) ** 2 <= NEAR * NEAR) return s;
      const spot = { key: id, name: "Near " + (lib.Npc.name(npc) ?? "?"), area, x: p[0], y: p[1] };
      spots.push(spot);
      return spot;
    }
    return elsewhere;
  };
}
