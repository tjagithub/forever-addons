import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { db, toggle, update } from "./pips";

// A removed nameplate is still the target's while its event runs, so look again a frame later.
const later = () => C_Timer.After(0, update);

events.on("PLAYER_ENTERING_WORLD", update).on("UPDATE_SHAPESHIFT_FORM", update);
events.on("PLAYER_TARGET_CHANGED", update).on("NAME_PLATE_UNIT_ADDED", update).on("NAME_PLATE_UNIT_REMOVED", later);
events
  .unit("UNIT_POWER_FREQUENT", "player", update)
  .unit("UNIT_DISPLAYPOWER", "player", update);
db.ready(update);

slash("ENERGYPIPS", "/pips").fallback(() => print("Energy Pips: " + (toggle() ? "shown" : "hidden")));
