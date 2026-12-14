import { store } from "@forever/kit/store";

export const db = store("QuestBookDB", { zoom: 1, window: { point: "CENTER", x: 0, y: 0, width: 860, height: 520 }, minimap: { angle: 240, hide: false }, judge: "" });
