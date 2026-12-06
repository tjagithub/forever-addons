import { readable } from "../secret";

export interface MinimapState {
  /** Degrees round the minimap, 0 at the right, counter-clockwise. */
  angle: number;
  hide: boolean;
}

export interface MinimapOptions {
  name: string;
  icon: string | number;
  title: string;
  /** Tooltip lines under the title, read on each hover. */
  lines?: (this: void) => string[];
  click: (this: void, button: string) => void;
  /** Saved table, e.g. a store's data.minimap, so the position survives a reload. */
  state: MinimapState;
}

const ART = "Interface\\Minimap\\";

function place(b: Button, map: Frame, angle: number): void {
  const r = (readable(map.GetWidth(), 140) as number) / 2 + 5;
  const a = math.rad(angle);
  b.ClearAllPoints();
  b.SetPoint("CENTER", map, "CENTER", math.cos(a) * r, math.sin(a) * r);
}

/** A round button on the minimap's rim: click runs opts.click, drag slides it round the edge. */
export function minimapButton(opts: MinimapOptions): Button {
  const map = _G["Minimap"] as Frame;
  const b = CreateFrame("Button", opts.name, map);
  b.SetSize(31, 31);
  b.SetFrameStrata("MEDIUM");
  b.SetFrameLevel(8);
  b.RegisterForClicks("AnyUp");
  b.RegisterForDrag("LeftButton");
  b.SetHighlightTexture(ART + "UI-Minimap-ZoomButton-Highlight");

  const bg = b.CreateTexture(undefined, "BACKGROUND");
  bg.SetTexture(ART + "UI-Minimap-Background");
  bg.SetSize(24, 24);
  bg.SetPoint("CENTER", 0, 1);
  const icon = b.CreateTexture(undefined, "ARTWORK");
  icon.SetTexture(opts.icon);
  icon.SetSize(18, 18);
  icon.SetPoint("CENTER", 0, 1);
  icon.SetMask("Interface\\CharacterFrame\\TempPortraitAlphaMask");
  const ring = b.CreateTexture(undefined, "OVERLAY");
  ring.SetTexture(ART + "MiniMap-TrackingBorder");
  ring.SetSize(50, 50);
  ring.SetPoint("TOPLEFT");

  b.SetScript("OnClick", (_self: Button, button: string) => opts.click(button));
  b.SetScript("OnEnter", () => {
    GameTooltip.SetOwner(b, "ANCHOR_LEFT");
    GameTooltip.SetText(opts.title, 1, 1, 1, 1);
    for (const l of opts.lines?.() ?? []) GameTooltip.AddLine(l, 1, 0.82, 0, true);
    GameTooltip.Show();
  });
  b.SetScript("OnLeave", () => GameTooltip.Hide());
  b.SetScript("OnDragStart", () => {
    GameTooltip.Hide();
    b.SetScript("OnUpdate", () => {
      const [mx, my] = map.GetCenter();
      const [cx, cy] = GetCursorPosition();
      const scale = readable(map.GetEffectiveScale(), 1) as number;
      if (issecretvalue(mx) || issecretvalue(my) || mx === undefined || my === undefined) return;
      opts.state.angle = math.deg(math.atan2(cy / scale - my, cx / scale - mx));
      place(b, map, opts.state.angle);
    });
  });
  b.SetScript("OnDragStop", () => b.SetScript("OnUpdate", undefined));

  place(b, map, opts.state.angle);
  b.SetShown(!opts.state.hide);
  return b;
}
