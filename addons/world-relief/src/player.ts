import { unitPosition } from "@forever/kit/map";
import { readable } from "@forever/kit/secret";
import { cam } from "./camera";
import { db } from "./config";
import { subFromWorld } from "./terrain";

export const player = { known: false, cont: 0, x: 0, y: 0, facing: 0 };

/** What a change needs: nothing, moving the markers, or rebuilding the mesh. */
export const enum Change {
  None = 0,
  Markers = 1,
  Mesh = 2,
}

/** Reads the player's world position into sub-units and says what the change needs redrawn. */
export function trackPlayer(): Change {
  const [instance, north, west] = unitPosition("player");
  const was = player.known;
  if (instance !== 0 && instance !== 1) {
    player.known = false;
    return was ? Change.Markers : Change.None;
  }
  const [x, y] = subFromWorld(north, west);
  const facing = readable(GetPlayerFacing(), 0) ?? 0;
  const moved = !was || instance !== player.cont || math.abs(x - player.x) + math.abs(y - player.y) > 0.02;
  const turned = math.abs(facing - player.facing) > 0.02;
  player.known = true;
  player.cont = instance;
  player.x = x;
  player.y = y;
  player.facing = facing;
  let change = moved || turned ? Change.Markers : Change.None;
  if (cam.follow) {
    cam.cont = instance;
    cam.x = x;
    cam.y = y;
    if (moved) change = Change.Mesh;
  }
  if (db.data.rotate && (turned || cam.yaw !== facing)) {
    cam.yaw = facing;
    change = Change.Mesh;
  }
  return change;
}
