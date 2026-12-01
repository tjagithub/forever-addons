import { text, texture } from "@forever/kit/ui";
import { db, ICON, iconMarkup, KINDS, type Kind } from "./config";

type Icon = string | number;

declare const IconDataProviderExtraType: { None: number };

// Blizzard's shared grid (ScrollBoxSelectorTemplate) and the macro icon list behind it.
interface Selector extends Frame {
  SetSetupCallback(fn: (this: void, button: SelectorButton, index: number, icon: Icon) => void): void;
  SetSelectedCallback(fn: (this: void, index: number, icon: Icon) => void): void;
  SetSelectionsDataProvider(get: (this: void, index: number) => Icon | undefined, count: (this: void) => number): void;
  SetSelectedIndex(index: number | undefined): void;
  SetCustomStride(stride: number): void;
  AdjustScrollBarOffsets(x: number, top: number, bottom: number): void;
}
interface SelectorButton extends Button {
  SetIconTexture(icon: Icon): void;
}
interface IconProvider {
  GetNumIcons(): number;
  GetIconByIndex(index: number): Icon | undefined;
  Release(): void;
}
interface Row {
  icon: Texture;
  mark: Texture;
}

const rows = new LuaMap<Kind, Row>();
let active: Kind = "unique";
let preview: FontString;
let grid: Selector;
let provider: IconProvider | undefined;
let category: { GetID(): number } | undefined;

function refresh(this: void): void {
  for (const [kind] of KINDS) {
    const row = rows.get(kind)!;
    const pick = db.data.icons[kind];
    row.icon.SetTexture(pick === undefined || pick === false ? ICON[kind] : pick);
    row.icon.SetDesaturated(pick === false);
    row.icon.SetAlpha(pick === false ? 0.35 : 1);
    row.mark.SetShown(kind === active);
  }
  const icons: string[] = [];
  for (const [kind] of KINDS) {
    const m = iconMarkup(kind);
    if (m) icons.push(m);
  }
  preview.SetText("|cffa335eeHelm of Testing|r  |cff808080[|r " + table.concat(icons, " ") + " |cff808080]|r");
}

function choose(kind: Kind, pick: Icon | false | undefined): void {
  db.data.icons[kind] = pick;
  refresh();
}

function smallButton(parent: Frame, label: string, x: number, y: number, onClick: (this: void) => void): Button {
  const b = CreateFrame("Button", undefined, parent, "UIPanelButtonTemplate");
  b.SetSize(96, 22);
  b.SetPoint("TOPLEFT", x, y);
  b.SetText(label);
  b.SetScript("OnClick", onClick);
  return b;
}

function build(panel: Frame): void {
  text(panel, "ARTWORK", "GameFontHighlightLarge").point("TOPLEFT", 16, -16).set("Condensed Tooltips");

  const enabled = CreateFrame("CheckButton", undefined, panel, "UICheckButtonTemplate");
  enabled.SetPoint("TOPLEFT", 12, -40);
  enabled.SetChecked(db.data.enabled);
  enabled.SetScript("OnClick", () => {
    db.data.enabled = enabled.GetChecked();
  });
  text(panel, "ARTWORK", "GameFontHighlight").anchor("LEFT", enabled, "RIGHT", 2, 0).set("Condense item tooltips");

  text(panel, "ARTWORK", "GameFontNormalSmall").point("TOPLEFT", 16, -78).set("Pick a row, then click an icon on the right.");
  KINDS.forEach(([kind, label], i) => {
    const y = -98 - i * 36;
    const b = CreateFrame("Button", undefined, panel);
    b.SetSize(30, 30);
    b.SetPoint("TOPLEFT", 16, y);
    b.SetHighlightTexture("Interface\\Buttons\\ButtonHilight-Square", "ADD");
    const icon = texture(b, "ARTWORK").fill().done();
    const mark = texture(b, "OVERLAY").fill().file("Interface\\Buttons\\CheckButtonHilight").done();
    mark.SetBlendMode("ADD");
    b.SetScript("OnClick", () => {
      active = kind;
      grid.SetSelectedIndex(undefined);
      refresh();
    });
    text(panel, "ARTWORK", "GameFontHighlight").anchor("LEFT", b, "RIGHT", 8, 0).set(label);
    rows.set(kind, { icon, mark });
  });

  const below = -98 - KINDS.length * 36 - 6;
  smallButton(panel, "Default", 16, below, () => choose(active, undefined));
  smallButton(panel, "Hide", 116, below, () => choose(active, false));
  preview = text(panel, "ARTWORK", "GameFontHighlight").point("TOPLEFT", 16, below - 36).done();

  // The grid lays itself out on its first OnShow, so build it hidden and show it once configured.
  const holder = CreateFrame("Frame", undefined, panel);
  holder.Hide();
  holder.SetPoint("TOPLEFT", 260, -78);
  holder.SetPoint("BOTTOMRIGHT", -16, 16);
  grid = CreateFrame("Frame", undefined, holder, "ScrollBoxSelectorTemplate") as Selector;
  grid.SetPoint("TOPLEFT");
  grid.SetPoint("BOTTOMLEFT");
  grid.SetWidth(350);
  grid.SetCustomStride(7);
  grid.SetSetupCallback((button, _index, icon) => button.SetIconTexture(icon));
  grid.SetSelectedCallback((_index, icon) => choose(active, icon));
  holder.Show();
}

// The icon list holds every macro icon, so it only lives while the panel is open.
function onShow(this: void, panel: Frame): void {
  if (!preview) build(panel);
  if (!provider) {
    const p: IconProvider = CreateAndInitFromMixin(IconDataProviderMixin, IconDataProviderExtraType.None);
    provider = p;
    grid.SetSelectionsDataProvider((i) => p.GetIconByIndex(i), () => p.GetNumIcons());
  }
  refresh();
}

function onHide(this: void): void {
  provider?.Release();
  provider = undefined;
}

export function registerOptions(): void {
  const panel = CreateFrame("Frame");
  panel.SetScript("OnShow", onShow);
  panel.SetScript("OnHide", onHide);
  category = Settings.RegisterCanvasLayoutCategory(panel, "Condensed Tooltips");
  Settings.RegisterAddOnCategory(category);
}

export function openOptions(): void {
  if (category) Settings.OpenToCategory(category.GetID());
}
