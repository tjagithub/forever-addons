import { readable } from "@forever/kit/secret";
import { active, tooltipLines, type Totals } from "./xp";

interface ExpBar extends Frame {
  StatusBar: StatusBar;
}
declare const StatusTrackingBarManager: Frame & { barContainers: (Frame & { bars: Record<number, ExpBar | undefined> })[] };
declare const StatusTrackingBarInfo: { BarsEnum: { Experience: number } };

interface Overlay {
  bar: ExpBar;
  ready: Texture;
  all: Texture;
}

const overlays: Overlay[] = [];
let current: Totals = { ready: 0, all: 0 };

// Below the fill and above the background, so only the part past current XP shows, like rested XP.
function layer(bar: ExpBar, sub: number, alpha: number): Texture {
  const t = bar.StatusBar.CreateTexture(undefined, "BORDER", undefined, sub);
  t.SetColorTexture(1, 0.82, 0, alpha);
  t.SetPoint("TOPLEFT");
  t.SetPoint("BOTTOMLEFT");
  t.Hide();
  return t;
}

function stretch(t: Texture, width: number, ratio: number, gain: number): void {
  t.SetWidth(math.max(math.min(ratio, 1) * width, 1));
  t.SetShown(gain > 0);
}

function paint(o: Overlay): void {
  const on = active();
  const max = math.max(UnitXPMax("player"), 1);
  const cur = UnitXP("player");
  const width = readable(o.bar.StatusBar.GetWidth(), 0);
  stretch(o.all, width, (cur + current.all) / max, on ? current.all : 0);
  stretch(o.ready, width, (cur + current.ready) / max, on ? current.ready : 0);
}

export function setTotals(t: Totals): void {
  current = t;
  for (const o of overlays) paint(o);
}

export function hookBars(): void {
  for (const container of StatusTrackingBarManager.barContainers) {
    const bar = container.bars[StatusTrackingBarInfo.BarsEnum.Experience];
    if (!bar) continue;
    const o: Overlay = { bar, all: layer(bar, -2, 0.3), ready: layer(bar, -1, 0.6) };
    overlays.push(o);
    bar.StatusBar.HookScript("OnSizeChanged", () => paint(o));
    bar.HookScript("OnEnter", () => {
      if (!active() || current.all <= 0) return;
      if (!GameTooltip.IsShown()) GameTooltip.SetOwner(bar, "ANCHOR_TOP");
      GameTooltip.AddLine(" ");
      GameTooltip.AddLine("Quest XP", 1, 1, 1);
      tooltipLines(GameTooltip, current);
      GameTooltip.Show();
    });
  }
}
