import { continentZones } from "@forever/kit/map";
import { readable } from "@forever/kit/secret";
import { player } from "./player";
import { mapToSub, type MapVector } from "./zone";

/** Where the player's corpse lies while they are dead, as a sub-unit point. */
export const corpse = { known: false, cont: 0, x: 0, y: 0 };
let wait = 0;
let lastMap: number | undefined;

function find(mapID: number): boolean {
  const pos = C_DeathInfo.GetCorpseMapPosition(mapID) as MapVector | undefined;
  if (pos === undefined) return false;
  const [u, v] = pos.GetXY();
  const [c, x, y] = mapToSub(mapID, u, v);
  if (c !== 0 && c !== 1) return false;
  corpse.cont = c;
  corpse.x = x;
  corpse.y = y;
  lastMap = mapID;
  return true;
}

/** Looks for the corpse once a second while dead, on the last map it was found on first; true when it changed. */
export function trackCorpse(elapsed: number): boolean {
  wait -= elapsed;
  if (wait > 0) return false;
  wait = 1;
  const was = corpse.known;
  const wx = corpse.x;
  const wy = corpse.y;
  corpse.known = false;
  if (readable(UnitIsDeadOrGhost("player"), false) === true && player.known) {
    const here = C_Map.GetBestMapForUnit("player");
    corpse.known = (lastMap !== undefined && find(lastMap)) || (here !== undefined && find(here));
    if (!corpse.known) for (const mapID of continentZones(player.cont)) if (find(mapID)) {
      corpse.known = true;
      break;
    }
  }
  return corpse.known !== was || corpse.x !== wx || corpse.y !== wy;
}
