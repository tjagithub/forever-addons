import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { db } from "./config";
import { pctLabel, printTrip, settings } from "./trip";
import { boarded } from "./guide";
import { moved, questLogChanged, setMinPct, stop, toggle, toggleMinimap, turnedIn } from "./window";

const say = (msg: string) => print("|cff66ccffTime to Go|r: " + msg);

let flying = false;

events
  .on("PLAYER_CONTROL_LOST", () =>
    C_Timer.After(0.5, () => {
      if (!UnitOnTaxi("player")) return;
      flying = true;
      boarded();
    }),
  )
  .on("PLAYER_CONTROL_GAINED", () => {
    if (!flying) return;
    flying = false;
    moved();
  })
  .on("PLAYER_ENTERING_WORLD", (login, reload) => {
    if (!login && !reload) moved();
  })
  .on("QUEST_TURNED_IN", (id) => turnedIn(id))
  .on("QUEST_ACCEPTED", () => questLogChanged())
  .on("QUEST_LOG_UPDATE", () => questLogChanged());

slash("TIMETOGO", "/ttg", "/timetogo", "/tir")
  .on("speed", (args) => {
    settings.speed = tonumber(args);
    say(settings.speed === undefined ? "ground speed from your character." : string.format("ground speed %.1f yd/s.", settings.speed));
  })
  .on("min", (args) => {
    setMinPct(tonumber(args) ?? 0);
    say(db.data.minPct > 0 ? "skipping quests under " + pctLabel(db.data.minPct) + " of a level." : "routing every completed quest.");
  })
  .on("print", () => printTrip(say))
  .on("stop", () => {
    stop();
    say("route ended.");
  })
  .on("minimap", () => say(toggleMinimap() ? "minimap button shown." : "minimap button hidden; /ttg minimap brings it back."))
  .fallback(toggle);
