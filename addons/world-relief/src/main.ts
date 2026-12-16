import { compartment } from "@forever/kit/compartment";
import { slash } from "@forever/kit/slash";
import { boatsTick, listen } from "./boats";
import { events } from "@forever/kit/events";
import { cam } from "./camera";
import { clamp, db } from "./config";
import { trackGroup } from "./group";
import { openOptions, registerOptions } from "./options";
import { Change, trackPlayer } from "./player";
import { hookQuestie, questsChanged, questsTick } from "./quests";
import { continentCentre, worldFromSub, YARDS_PER_SUB } from "./terrain";
import { nearestTrees } from "./trees";
import { player } from "./player";
import { refreshEntrances } from "./dungeons";
import { trackCorpse } from "./corpse";
import { routeTick } from "./route";
import { applyLock, cog, invalidate, place, resize, root, tick, toggleStats } from "./window";
import { refreshWaypoint } from "./waypoint";
import { refreshZone } from "./zone";

registerOptions();
cog.SetScript("OnClick", openOptions);

function onZone(): void {
  refreshZone();
  refreshEntrances();
  invalidate();
}

let poll = 0;
root.SetScript("OnUpdate", (_self, elapsed) => {
  poll -= elapsed;
  let change = Change.None;
  if (poll <= 0) {
    poll = 0.1;
    change = trackPlayer();
    if (trackGroup() && change === Change.None) change = Change.Markers;
  }
  if (questsTick(elapsed, cam.cont) && change === Change.None) change = Change.Markers;
  if (boatsTick(elapsed) && change === Change.None) change = Change.Markers;
  if (trackCorpse(elapsed)) change = Change.Mesh;
  const routed = routeTick(elapsed);
  if (routed > change) change = routed;
  tick(elapsed, change);
});

events.on("PLAYER_ENTERING_WORLD", onZone).on("ZONE_CHANGED_NEW_AREA", onZone);
events.on("USER_WAYPOINT_UPDATED", () => {
  refreshWaypoint();
  invalidate();
});
for (const name of ["QUEST_LOG_UPDATE", "QUEST_ACCEPTED", "QUEST_TURNED_IN", "QUEST_REMOVED", "QUESTLINE_UPDATE", "PLAYER_LEVEL_UP"] as const) events.on(name, questsChanged);

// Rides are learned with the map closed too.
C_Timer.NewTicker(1, listen);

events.once("PLAYER_LOGIN", () => {
  cam.yaw = db.data.yaw;
  cam.zoom = db.data.zoom;
  hookQuestie();
  refreshWaypoint();
  resize();
  place();
  applyLock();
  if (db.data.shown) {
    trackPlayer();
    root.Show();
  }
});

function toggle(): void {
  if (root.IsShown()) root.Hide();
  else {
    trackPlayer();
    invalidate();
    root.Show();
  }
}

compartment({
  icon: "Interface\\Icons\\INV_Misc_Map02",
  title: "World Relief",
  lines: () => ["Click to show or hide the map. Right-click for options."],
  click: (btn) => (btn === "RightButton" ? openOptions() : toggle()),
});

function setNumber(key: "exag" | "detail" | "alpha", arg: string, scale = 1): void {
  const n = tonumber(arg);
  if (n !== undefined) db.data[key] = clamp(key, n / scale);
  invalidate();
}

function viewContinent(cont: number): void {
  cam.follow = false;
  cam.cont = cont;
  [cam.x, cam.y] = continentCentre(cont);
  invalidate();
}

slash("WORLDRELIEF", "/relief", "/wr")
  .on("exag", (arg) => {
    setNumber("exag", arg);
    print(`World Relief: height x${db.data.exag}`);
  })
  .on("detail", (arg) => {
    setNumber("detail", arg);
    print(`World Relief: zone detail ${db.data.detail} cells`);
  })
  .on("alpha", (arg) => {
    setNumber("alpha", arg, 100);
    print(`World Relief: opacity ${math.floor(db.data.alpha * 100 + 0.5)}%`);
  })
  .on("sea", () => {
    db.data.sea = !db.data.sea;
    print(`World Relief: sea floor ${db.data.sea ? "hidden" : "shown"}`);
    invalidate();
  })
  .on("rotate", () => {
    db.data.rotate = !db.data.rotate;
    print(`World Relief: ${db.data.rotate ? "turns with you" : "fixed view"}`);
    invalidate();
  })
  .on("size", (arg) => {
    const [w, h] = string.match(arg, "^(%d+)%s+(%d+)$");
    const width = tonumber(w);
    const height = tonumber(h);
    if (width !== undefined && height !== undefined) {
      db.data.width = clamp("width", width);
      db.data.height = clamp("height", height);
      resize();
    }
  })
  .on("water", () => {
    db.data.water = !db.data.water;
    invalidate();
    print(`World Relief: lakes and rivers ${db.data.water ? "filled" : "shown as beds"}`);
  })
  .on("trees", () => {
    db.data.trees = !db.data.trees;
    invalidate();
    print(`World Relief: big trees ${db.data.trees ? "shown" : "hidden"}`);
  })
  .on("buildings", () => {
    db.data.buildings = !db.data.buildings;
    invalidate();
    print(`World Relief: buildings ${db.data.buildings ? "shown" : "hidden"}`);
  })
  .on("near", () => {
    if (!player.known) return print("World Relief: position unknown here");
    const [north, west] = worldFromSub(player.x, player.y);
    print(`World Relief: you are at cont ${player.cont} north ${math.floor(north)} west ${math.floor(west)}; smallest tree ${db.data.treeMin} yd`);
    for (const [d, t] of nearestTrees(player.cont, player.x, player.y, 5)) {
      print(`  tree ${math.floor(d * YARDS_PER_SUB)} yd away, ${math.floor(t.h * YARDS_PER_SUB)} yd tall, trunk ${math.floor(t.r * YARDS_PER_SUB * 10) / 10} yd`);
    }
  })
  .on("dungeons", () => {
    db.data.dungeons = !db.data.dungeons;
    invalidate();
    print(`World Relief: dungeon entrances ${db.data.dungeons ? "shown" : "hidden"}`);
  })
  .on("ports", () => {
    db.data.ports = !db.data.ports;
    invalidate();
    print(`World Relief: ship ports ${db.data.ports ? "shown" : "hidden"}`);
  })
  .on("path", () => {
    db.data.route = !db.data.route;
    invalidate();
    print(`World Relief: walking path ${db.data.route ? "shown" : "hidden"}`);
  })
  .on("quests", () => {
    db.data.quests = !db.data.quests;
    print(`World Relief: quests ${db.data.quests ? "shown" : "hidden"}`);
  })
  .on("lock", () => {
    db.data.locked = !db.data.locked;
    applyLock();
    print(`World Relief: ${db.data.locked ? "locked" : "unlocked"}`);
  })
  .on("options", openOptions)
  .on("stats", () => print(`World Relief: stats ${toggleStats() ? "shown" : "hidden"}`))
  .on("follow", () => {
    cam.follow = true;
    invalidate();
  })
  .on("kalimdor", () => viewContinent(1))
  .on("eastern", () => viewContinent(0))
  .fallback(toggle);
