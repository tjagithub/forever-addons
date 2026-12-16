import { store } from "@forever/kit/store";

export const db = store("TimeToGoDB", {
  point: "CENTER",
  x: 0,
  y: 0,
  width: 640,
  height: 460,
  /** Completed quests worth less than this share of a level are left off the route. */
  minPct: 0,
});
