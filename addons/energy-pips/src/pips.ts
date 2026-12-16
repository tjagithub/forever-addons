// Energy can be secret in combat, so nothing here reads it: each pip is a status bar the client fills.
import { readable } from "@forever/kit/secret";
import { store } from "@forever/kit/store";
import { bar, frame, text, texture } from "@forever/kit/ui";
import { updateCombo } from "./combo";

const PER = 5, BLOCK = 4;
const PIP_W = 9, PIP_H = 14, GAP = 2, BLOCK_GAP = 4;
const FILL = "Interface\\Buttons\\WHITE8X8";

export const db = store("EnergyPipsDB", { hidden: false, x: 0, y: -140 });

const root = frame("EnergyPipsFrame").size(1, PIP_H).draggable().done();
root.SetClampedToScreen(true);
root.Hide();
const amount = text(root, "OVERLAY", "GameFontHighlight").anchor("LEFT", root, "RIGHT", 6, 0).done();

const pips: StatusBar[] = [];

function place(): void {
  root.ClearAllPoints();
  root.SetPoint("CENTER", UIParent, "CENTER", db.data.x, db.data.y);
}

root.SetScript("OnDragStop", () => {
  root.StopMovingOrSizing();
  const [x, y] = root.GetCenter();
  const [cx, cy] = UIParent.GetCenter();
  db.data.x = (readable(x, 0) as number) - (readable(cx, 0) as number);
  db.data.y = (readable(y, 0) as number) - (readable(cy, 0) as number);
  place();
});

/** A bar over one pip that is empty at `from` energy and full at `to`. */
function layer(x: number, level: number, from: number, to: number): StatusBar {
  const b = bar(undefined, root).size(PIP_W, PIP_H).texture(FILL).range(from, to).level(level).done();
  b.SetPoint("LEFT", x, 0);
  pips.push(b);
  return b;
}

function pulse(b: StatusBar): void {
  const group = b.CreateAnimationGroup() as AnimationGroup;
  const fade = group.CreateAnimation("Alpha") as Alpha;
  fade.SetFromAlpha(0.15);
  fade.SetToAlpha(0.75);
  fade.SetDuration(0.45);
  group.SetLooping("BOUNCE");
  group.Play();
}

function build(max: number): void {
  let x = 0;
  for (const i of $range(1, math.ceil(max / PER))) {
    const full = i * PER, before = full - PER;
    texture(root, "BACKGROUND").size(PIP_W, PIP_H).point("LEFT", x, 0).color(0, 0, 0, 0.55);
    // Lights once the pip before is full, so it marks the one filling up.
    const filling = layer(x, 2, before - 1, before);
    filling.SetStatusBarColor(1, 0.95, 0.6);
    pulse(filling);
    // Covers the pulse once this pip is full. Energy is whole numbers, so it never shows part-filled.
    layer(x, 3, full - 1, full).SetStatusBarColor(1, 0.82, 0);
    x += PIP_W + (i % BLOCK === 0 ? BLOCK_GAP + GAP : GAP);
  }
  root.SetWidth(x - GAP);
}

export function update(): void {
  const [kind] = UnitPowerType("player");
  const shown = !db.data.hidden && readable(kind as number | undefined, -1) === Enum.PowerType.Energy;
  root.SetShown(shown);
  updateCombo(shown, root);
  if (!shown) return;
  if (pips.length === 0) {
    place();
    build(readable(UnitPowerMax("player", Enum.PowerType.Energy), 100) as number);
  }
  const energy = UnitPower("player", Enum.PowerType.Energy);
  for (const b of pips) b.SetValue(energy);
  amount.SetText(energy as unknown as string);
}

export function toggle(): boolean {
  db.data.hidden = !db.data.hidden;
  update();
  return !db.data.hidden;
}
