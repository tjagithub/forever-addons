import { readable } from "@forever/kit/secret";
import { bar, frame, text, texture } from "@forever/kit/ui";
import { db } from "./config";
import { book, Key, NAMES } from "./spells";
import { remaining } from "./state";

const ICON_CROP = 0.07;
const PLACEHOLDER = 134400;

export const root = frame("FeralAssistFrame").size(52).strata("MEDIUM").draggable().done();
const icon = texture(root).fill().coords(ICON_CROP, 1 - ICON_CROP, ICON_CROP, 1 - ICON_CROP).done();
const cooldown = CreateFrame("Cooldown", undefined, root, "CooldownFrameTemplate") as Cooldown;
cooldown.SetAllPoints(root);
cooldown.SetDrawEdge(false);
const bind = text(root, "OVERLAY", "NumberFontNormal").point("TOPRIGHT", -3, -4).done();

const nextFrame = frame(undefined, root).size(30).anchor("BOTTOMLEFT", root, "BOTTOMRIGHT", 6, 0).alpha(0.75).done();
const nextIcon = texture(nextFrame).fill().coords(ICON_CROP, 1 - ICON_CROP, ICON_CROP, 1 - ICON_CROP).done();

function timerBar(key: Key, r: number, g: number, b: number, y: number) {
  const sb = bar(undefined, root).size(52, 7).anchor("TOP", root, "BOTTOM", 0, y).texture("Interface\\TargetingFrame\\UI-StatusBar").color(r, g, b).range(0, 1).done();
  texture(sb, "BACKGROUND").fill().color(0, 0, 0, 0.6);
  const label = text(sb, "OVERLAY", "GameFontHighlightSmall").point("LEFT", 2, 0).done();
  return { key, sb, label };
}
const timers = [timerBar("rake", 1, 0.55, 0.1, -3), timerBar("rip", 0.85, 0.1, 0.1, -12)];

root.SetScript("OnDragStop", () => {
  root.StopMovingOrSizing();
  const [point, , , x, y] = root.GetPoint();
  db.data.point = readable(point, "CENTER") ?? "CENTER";
  db.data.x = readable(x, 0) ?? 0;
  db.data.y = readable(y, 0) ?? 0;
});

export function place(): void {
  root.ClearAllPoints();
  root.SetPoint(db.data.point, UIParent, db.data.point, db.data.x, db.data.y);
  root.EnableMouse(!db.data.locked);
}

let shownKey: Key | undefined;

/** Clears the cooldown swipe when the suggestion changes; SPELL_UPDATE_COOLDOWN also calls this. */
export function syncCooldown(): void {
  const spell = shownKey === undefined ? undefined : book[shownKey];
  const dur = spell === undefined ? undefined : C_Spell.GetSpellCooldownDuration(spell.id);
  if (dur === undefined) cooldown.Clear();
  else cooldown.SetCooldownFromDurationObject(dur, true);
}

export function render(now: Key | undefined, next: Key | undefined): void {
  const spell = now === undefined ? undefined : book[now];
  icon.SetTexture(spell?.icon ?? PLACEHOLDER);
  bind.SetText(spell?.bind ?? "");
  if (now !== shownKey) {
    shownKey = now;
    syncCooldown();
  }

  if (spell !== undefined) {
    const [usable, noEnergy] = C_Spell.IsSpellUsable(spell.id);
    const inRange = readable(C_Spell.IsSpellInRange(spell.id, "target"), true) !== false;
    const pooling = readable(noEnergy, false) || !readable(usable, true);
    icon.SetDesaturated(pooling);
    icon.SetAlpha(pooling ? 0.55 : 1);
    if (inRange) icon.SetVertexColor(1, 1, 1);
    else icon.SetVertexColor(1, 0.35, 0.35);
  } else {
    icon.SetDesaturated(false);
    icon.SetAlpha(1);
    icon.SetVertexColor(1, 1, 1);
  }

  const nextSpell = next === undefined ? undefined : book[next];
  nextFrame.SetShown(nextSpell !== undefined);
  if (nextSpell) nextIcon.SetTexture(nextSpell.icon ?? PLACEHOLDER);

  for (const t of timers) {
    const spell = book[t.key];
    t.sb.SetShown(spell !== undefined);
    if (spell === undefined) continue;
    const left = remaining(t.key);
    t.sb.SetValue(spell.duration > 0 ? left / spell.duration : 0);
    t.label.SetText(left > 0 ? string.format("%s %.0f", NAMES[t.key], left) : NAMES[t.key]);
  }
}
