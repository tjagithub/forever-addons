import { button, text, texture } from "@forever/kit/ui";

export type RGB = [number, number, number];
// Attune's palette: green done, yellow under way, gray not yet.
export const GREEN: RGB = [0.373, 0.729, 0.275], YELLOW: RGB = [0.851, 0.608, 0], GRAY: RGB = [0.3, 0.3, 0.3];
export const KIND: Record<string, RGB> = { walk: [0.25, 0.27, 0.3], fly: [0.055, 0.306, 0.576], boat: [0.05, 0.42, 0.45], port: [0.35, 0.18, 0.55] };

export interface Box { btn: Button; fill: Texture; edge: Texture; icon: Texture; title: FontString; sub: FontString; time: FontString }
const boxes: Box[] = [];

/** The i-th reusable chart box on graph. */
export function node(graph: Frame, i: number): Box {
  if (boxes[i] !== undefined) return boxes[i];
  const btn = button(undefined, graph).done();
  const edge = texture(btn, "BACKGROUND").fill().done();
  const fill = texture(btn, "BORDER").point("TOPLEFT", 1, -1).with((t) => t.SetPoint("BOTTOMRIGHT", -1, 1)).done();
  const icon = texture(btn, "ARTWORK").point("LEFT", 6, 0).done();
  const title = text(btn, "OVERLAY", "GameFontHighlight").anchor("TOPLEFT", icon, "TOPRIGHT", 6, 0).justify("LEFT").done();
  title.SetPoint("RIGHT", -46, 0);
  title.SetWordWrap(false);
  const sub = text(btn, "OVERLAY", "GameFontNormalSmall").anchor("TOPLEFT", title, "BOTTOMLEFT", 0, -3).justify("LEFT").color(0.8, 0.8, 0.8).done();
  sub.SetPoint("RIGHT", -46, 0);
  sub.SetWordWrap(false);
  const time = text(btn, "OVERLAY", "GameFontHighlightSmall").point("RIGHT", -8, 0).done();
  btn.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
  btn.SetScript("OnLeave", () => GameTooltip.Hide());
  boxes[i] = { btn, fill, edge, icon, title, sub, time };
  return boxes[i];
}

/** Hides every box, ready for a fresh layout. */
export function hideNodes(): void {
  for (const b of boxes) b.btn.Hide();
}

export function art(t: Texture, atlas: string, file: string | undefined): void {
  if (file === undefined && C_Texture.GetAtlasInfo(atlas) !== undefined) return t.SetAtlas(atlas, false);
  t.SetTexture(file ?? "Interface\\Icons\\INV_Misc_Map_01");
  t.SetTexCoord(0.07, 0.93, 0.07, 0.93);
}

export function tip(owner: Button, title: string, lines: string[]): void {
  GameTooltip.SetOwner(owner, "ANCHOR_NONE");
  GameTooltip.SetPoint("TOPLEFT", owner, "TOPRIGHT", 10, 0);
  GameTooltip.SetText(title, 1, 0.82, 0, 1);
  for (const l of lines) GameTooltip.AddLine(l, 1, 1, 1, true);
  GameTooltip.Show();
}
