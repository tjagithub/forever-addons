import { frame, text, texture } from "@forever/kit/ui";
import { bandText } from "./board";

interface Head { box: Frame; fill: Texture; label: FontString }

/** The level range titles above the tree; they scroll sideways with it but not down. */
export class Header {
  readonly view: ScrollFrame;
  private readonly child: Frame;
  private heads: Head[] = [];

  constructor(root: Frame) {
    this.view = CreateFrame("ScrollFrame", undefined, root);
    this.child = frame(undefined, this.view).size(10, 18).done();
    this.view.SetScrollChild(this.child);
  }

  draw(columns: { band: number; x: number; width: number }[], mine: number, width: number): void {
    for (const h of this.heads) h.box.Hide();
    this.child.SetWidth(width);
    columns.forEach((c, i) => {
      const h = this.heads[i] ?? this.create();
      this.heads[i] = h;
      const here = c.band === mine;
      if (here) h.fill.SetColorTexture(0.85, 0.65, 0.1, 0.9);
      else h.fill.SetColorTexture(0.2, 0.2, 0.2, 0.8);
      h.label.SetText((here ? "|cff000000" : "|cffcccccc") + bandText(c.band) + (here ? " - you" : "") + "|r");
      h.box.SetSize(c.width - 4, 18);
      h.label.SetWidth(math.max(1, c.width - 12));
      h.box.ClearAllPoints();
      h.box.SetPoint("TOPLEFT", this.child, "TOPLEFT", c.x, 0);
      h.box.Show();
    });
  }

  private create(): Head {
    const box = frame(undefined, this.child).done();
    const fill = texture(box, "BACKGROUND").fill().done();
    const label = text(box, "OVERLAY", "GameFontHighlightSmall").point("LEFT", 6, 0).justify("LEFT").done();
    label.SetWordWrap(false);
    return { box, fill, label };
  }
}
