import { readable } from "@forever/kit/secret";
import { texture } from "@forever/kit/ui";

const STONE = "Interface\\FrameGeneral\\UI-Background-Rock";

/** A tinted stone texture standing in for leather; level orders it against the other backgrounds. */
function leather(on: Frame, level: number, r: number, g: number, b: number): Texture {
  const t = texture(on, "BACKGROUND").done();
  t.SetDrawLayer("BACKGROUND", level);
  t.SetTexture(STONE);
  t.SetVertexColor(r, g, b, 1);
  return t;
}

/** Dresses the window as a book: a leather cover, a spine behind the zones. The tree sits straight on the cover. */
export function bind(root: Frame, side: Frame): void {
  // A frame of its own, so the cover draws over the window template's own background.
  const cover = CreateFrame("Frame", undefined, root);
  cover.SetPoint("TOPLEFT", 4, -23);
  cover.SetPoint("BOTTOMRIGHT", -6, 5);
  cover.SetFrameLevel((readable(root.GetFrameLevel() as number, 1) as number | undefined) ?? 1);
  leather(cover, -2, 0.55, 0.32, 0.2).SetAllPoints();

  const spine = leather(side, 1, 0.42, 0.2, 0.13);
  spine.SetPoint("TOPLEFT", -4, 4);
  spine.SetPoint("BOTTOMRIGHT", 4, -4);
  // The raised bands across a spine, with gilding.
  for (const [edge, y] of [["TOP", 4], ["TOP", -1], ["BOTTOM", 1], ["BOTTOM", -4]] as const) {
    const band = texture(side, "BORDER").color(0.8, 0.62, 0.25, 0.9).done();
    band.SetPoint(edge + "LEFT" as FramePoint, -4, y);
    band.SetPoint(edge + "RIGHT" as FramePoint, 4, y);
    band.SetHeight(2);
  }
}
