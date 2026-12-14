import { button, text } from "@forever/kit/ui";
import { change, info, same, step } from "./cvars";
import type { Entry } from "./view";

export const ROW_H = 24;

/** One setting: its name, then a checkbox, a stepper or a text box, then a reset button. */
export class Row {
  private entry: Entry | undefined;
  private readonly root: Button;
  private readonly label: FontString;
  private readonly check: CheckButton;
  private readonly box: EditBox;
  private readonly less: Button;
  private readonly more: Button;
  private readonly reset: Button;

  constructor(parent: Frame, private readonly done: (this: void, problem: string | undefined) => void) {
    this.root = button(undefined, parent).done();
    this.root.SetHeight(ROW_H);
    this.label = text(this.root, "OVERLAY", "GameFontHighlightSmall").point("LEFT", 4, 0).point("RIGHT", -190, 0).justify("LEFT").done();
    this.label.SetHeight(ROW_H);
    this.root.SetScript("OnEnter", () => this.tooltip());
    this.root.SetScript("OnLeave", () => GameTooltip.Hide());

    this.check = CreateFrame("CheckButton", undefined, this.root, "UICheckButtonTemplate");
    this.check.SetSize(24, 24);
    this.check.SetPoint("RIGHT", -112, 0);
    this.check.SetScript("OnClick", () => this.flip());

    this.box = CreateFrame("EditBox", undefined, this.root, "InputBoxTemplate");
    this.box.SetSize(80, 20);
    this.box.SetPoint("RIGHT", -92, 0);
    this.box.SetAutoFocus(false);
    this.box.SetScript("OnEscapePressed", () => this.box.ClearFocus());
    this.box.SetScript("OnEnterPressed", () => {
      this.box.ClearFocus();
      this.apply(this.box.GetText() as string);
    });

    const small = (label: string, x: number, width: number, fn: (this: void) => void) => {
      const b = button(undefined, this.root, "UIPanelButtonTemplate").size(width, 20).point("RIGHT", x, 0).done();
      b.SetText(label);
      b.SetScript("OnClick", fn);
      return b;
    };
    this.less = small("-", -178, 22, () => this.nudge(-1));
    this.more = small("+", -66, 22, () => this.nudge(1));
    this.reset = small("Reset", -4, 56, () => this.restore());
  }

  show(entry: Entry, index: number, list: Frame): void {
    // Typing must not carry over to the setting a reused row now shows.
    if (this.entry?.cvar !== entry.cvar) this.box.ClearFocus();
    this.entry = entry;
    this.root.ClearAllPoints();
    this.root.SetPoint("TOPLEFT", 0, -index * ROW_H);
    this.root.SetPoint("RIGHT", list, "RIGHT", 0, 0);
    this.root.Show();
    const now = info(entry.cvar);
    const value = now?.value ?? "";
    const pick = entry.pick;
    const ranged = pick !== undefined && "min" in pick;
    const toggle = pick !== undefined && !ranged;
    this.label.SetText(entry.label);
    this.check.SetShown(toggle);
    if (toggle) this.check.SetChecked(!same(value, this.values()[1]));
    this.box.SetShown(!toggle);
    if (!this.box.HasFocus()) this.box.SetText(value);
    this.less.SetShown(ranged);
    this.more.SetShown(ranged);
    this.reset.SetShown(now !== undefined && !now.readOnly && !same(value, now.fallback));
  }

  hide(): void {
    this.root.Hide();
  }

  private values(): [string, string] {
    const p = this.entry?.pick;
    return p !== undefined && !("min" in p) ? [p.on ?? "1", p.off ?? "0"] : ["1", "0"];
  }

  private apply(value: string): void {
    if (this.entry !== undefined) this.done(change(this.entry.cvar, value));
  }

  private flip(): void {
    const [on, off] = this.values();
    this.apply(this.check.GetChecked() ? on : off);
  }

  private nudge(direction: number): void {
    const p = this.entry?.pick;
    if (p === undefined || !("min" in p)) return;
    this.apply(step(info(p.cvar)?.value ?? "", direction * p.step, p.min, p.max));
  }

  private restore(): void {
    const now = this.entry && info(this.entry.cvar);
    if (now !== undefined) this.apply(now.fallback);
  }

  private tooltip(): void {
    const e = this.entry;
    if (e === undefined) return;
    GameTooltip.SetOwner(this.root, "ANCHOR_RIGHT");
    GameTooltip.AddLine(e.cvar);
    if (e.help !== "") GameTooltip.AddLine(e.help, 1, 1, 1, true);
    GameTooltip.AddLine("Default: " + (info(e.cvar)?.fallback ?? "?"), 0.6, 0.6, 0.6);
    GameTooltip.Show();
  }
}
