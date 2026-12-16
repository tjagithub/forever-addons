// Combo points on the target's nameplate, or above the energy bar when it has none.
import { readable } from "@forever/kit/secret";
import { bar, frame, texture } from "@forever/kit/ui";

const PIP_W = 16, PIP_H = 8, GAP = 2;
const FILL = "Interface\\Buttons\\WHITE8X8";

const pips: StatusBar[] = [];
let row: Frame | undefined;

function build(): Frame {
  const max = readable(UnitPowerMax("player", Enum.PowerType.ComboPoints) as number, 5) as number;
  const made = frame("EnergyPipsCombo").size(max * (PIP_W + GAP) - GAP, PIP_H).done();
  for (const i of $range(1, max)) {
    const x = (i - 1) * (PIP_W + GAP);
    texture(made, "BACKGROUND").size(PIP_W, PIP_H).point("LEFT", x, 0).color(0, 0, 0, 0.55);
    // Full once there are i points; the client decides, so the count is never read.
    const pip = bar(undefined, made).size(PIP_W, PIP_H).texture(FILL).range(i - 1, i).color(1, 0.3, 0.15).done();
    pip.SetPoint("LEFT", x, 0);
    pips.push(pip);
  }
  return made;
}

export function updateCombo(wanted: boolean, fallback: Frame): void {
  const shown = wanted && readable(UnitCanAttack("player", "target") as boolean, true) === true;
  if (!shown) return row?.Hide();
  row ??= build();
  const plate = C_NamePlate.GetNamePlateForUnit("target") as Frame | undefined;
  row.SetParent(plate ?? fallback);
  row.ClearAllPoints();
  row.SetPoint("BOTTOM", plate ?? fallback, "TOP", 0, plate ? 2 : 4);
  row.SetFrameStrata("HIGH");
  row.Show();
  const points = UnitPower("player", Enum.PowerType.ComboPoints);
  for (const pip of pips) pip.SetValue(points);
}
