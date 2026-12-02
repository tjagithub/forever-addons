import { store } from "@forever/kit/store";

export type Mode = "auto" | "always" | "never";
export const db = store("FeralAssistDB", {
  point: "CENTER" as FramePoint,
  x: 0,
  y: -180,
  locked: false,
  rip: "auto" as Mode,
  shred: "auto" as Mode,
});
