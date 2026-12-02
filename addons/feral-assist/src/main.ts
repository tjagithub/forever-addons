import { afterCombat } from "@forever/kit/combat";
import { events } from "@forever/kit/events";
import { readable } from "@forever/kit/secret";
import { slash } from "@forever/kit/slash";
import { db, Mode } from "./config";
import { place, render, root, syncCooldown } from "./display";
import { after, pick, snapshot } from "./engine";
import { book, NAMES, refreshBook } from "./spells";
import { onCast, onComboChanged, onTargetChanged } from "./state";

const CAT_FORM = 1;
const say = (msg: string) => print("|cffff7d0aFeralAssist|r: " + msg);

function active(): boolean {
  if (GetShapeshiftFormID() !== CAT_FORM || !UnitExists("target")) return false;
  return readable(UnitCanAttack("player", "target"), false) && !readable(UnitIsDead("target"), true);
}

function tick(this: void): void {
  const on = active();
  root.SetShown(on || !db.data.locked);
  if (!on) return render(undefined, undefined);
  const s = snapshot();
  const now = pick(s);
  render(now, now === undefined ? undefined : pick(after(s, now)));
}

const refresh = () => afterCombat(refreshBook);

function start(): void {
  const [, cls] = UnitClass("player");
  if (readable(cls, "") !== "DRUID") return root.Hide();
  place();
  refreshBook();
  C_Timer.After(3, refresh);
  onComboChanged();
  C_Timer.NewTicker(0.1, tick);

  events
    .on("SPELLS_CHANGED", refresh)
    .on("ACTIONBAR_SLOT_CHANGED", refresh)
    .on("UPDATE_BINDINGS", refresh)
    .on("PLAYER_TARGET_CHANGED", onTargetChanged)
    .on("SPELL_UPDATE_COOLDOWN", syncCooldown)
    .on("UNIT_POWER_FREQUENT", (unit) => {
      if (!issecretvalue(unit) && unit === "player") onComboChanged();
    })
    .on("UNIT_SPELLCAST_SUCCEEDED", (unit, _guid, spellID) => {
      if (!issecretvalue(unit) && unit === "player" && !issecretvalue(spellID)) onCast(spellID);
    });
}

events.once("PLAYER_LOGIN", start);

const MODES: Record<string, Mode> = { auto: "auto", always: "always", never: "never" };
function setMode(field: "rip" | "shred", arg: string): void {
  const mode = MODES[string.lower(arg)];
  if (mode !== undefined) db.data[field] = mode;
  say(string.format("%s is %s", field, db.data[field]));
}

slash("FERALASSIST", "/feral", "/fa")
  .on("lock", () => {
    db.data.locked = true;
    place();
    say("locked; it shows in cat form with a hostile target.");
  })
  .on("unlock", () => {
    db.data.locked = false;
    place();
    say("unlocked; drag the icon to move it.");
  })
  .on("rip", (arg) => setMode("rip", arg))
  .on("shred", (arg) => setMode("shred", arg))
  .on("reset", () => {
    db.data.point = "CENTER";
    db.data.x = 0;
    db.data.y = -180;
    place();
  })
  .fallback(() => {
    const known: string[] = [];
    for (const [key, name] of pairs(NAMES)) {
      const spell = book[key];
      if (spell) known.push(string.format("%s(%d%s%s)", name, spell.id, spell.duration > 0 ? " " + spell.duration + "s" : "", spell.bind !== "" ? " " + spell.bind : ""));
    }
    say("lock | unlock | reset | rip auto|always|never | shred auto|always|never");
    say(string.format("rip=%s shred=%s; spells: %s", db.data.rip, db.data.shred, table.concat(known, ", ")));
  });
