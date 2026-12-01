import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { store } from "@forever/kit/store";
import { bar, frame, text } from "@forever/kit/ui";

const db = store("HelloForeverDB", { shown: true, x: 0, y: -160 });

const root = frame("HelloForeverFrame").size(220, 22).strata("MEDIUM").draggable().done();
const hp = bar(undefined, root).fill().texture("Interface\\TargetingFrame\\UI-StatusBar").color(0.2, 0.8, 0.3).done();
text(root, "OVERLAY", "GameFontHighlightSmall").point("CENTER").set("Health");

function place(this: void): void {
  root.ClearAllPoints();
  root.SetPoint("CENTER", db.data.x, db.data.y);
  root.SetShown(db.data.shown);
}

// Health is secret in restricted combat; the bar renders it without Lua reading it.
function refresh(this: void): void {
  hp.SetMinMaxValues(0, UnitHealthMax("player"));
  hp.SetValue(UnitHealth("player"));
}

db.ready(place);

events
  .on("PLAYER_ENTERING_WORLD", refresh)
  .unit("UNIT_HEALTH", "player", refresh)
  .unit("UNIT_MAXHEALTH", "player", refresh);

root.HookScript("OnDragStop", () => {
  const [, , , x, y] = root.GetPoint(1);
  // Anchors read as secret during encounters; keep the last saved position then.
  if (x !== undefined && y !== undefined && !issecretvalue(x) && !issecretvalue(y)) {
    db.data.x = x;
    db.data.y = y;
  }
});

slash("HELLOFOREVER", "/hello", "/hf")
  .on("toggle", () => {
    db.data.shown = !db.data.shown;
    root.SetShown(db.data.shown);
  })
  .on("reset", () => {
    db.data.x = 0;
    db.data.y = -160;
    place();
  })
  .fallback(() => print("|cff33ff99Hello Forever|r: /hello toggle | reset"));
