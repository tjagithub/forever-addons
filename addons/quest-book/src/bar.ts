import { texture } from "@forever/kit/ui";
import type { Status } from "./graph";
import { COLOURS } from "./tree";

export type Counts = Record<Status, number>;
const ORDER: Status[] = ["done", "ready", "active", "open", "locked"];
// The cards' grey for locked quests is too dark to see in a thin bar.
const GREY: [number, number, number] = [0.45, 0.45, 0.45];

/** A zone's quests as one stacked bar behind its name, in the colours of the cards. */
export class Bar {
  private readonly parts: Texture[] = [];
  private readonly mark: Texture;

  constructor(private readonly row: Button, private readonly width: number, private readonly height: number) {
    this.mark = texture(row, "ARTWORK").size(3, height).point("TOPLEFT", 0, -1).color(1, 1, 1, 0.9).done();
  }

  /** The zone on show is brighter, with a white edge. */
  draw(counts: Counts, here: boolean): void {
    let total = 0;
    for (const s of ORDER) total += counts[s];
    let x = 0;
    for (let i = 0; i < ORDER.length; i++) {
      const s = ORDER[i];
      const part = this.parts[i] ?? texture(this.row, "BACKGROUND").done();
      this.parts[i] = part;
      // At least 2 wide, so that one quest among hundreds still shows.
      const w = counts[s] === 0 ? 0 : math.min(this.width - x, math.max(2, (counts[s] / total) * this.width));
      part.SetShown(w > 0);
      if (w <= 0) continue;
      const [r, g, b] = s === "locked" ? GREY : COLOURS[s];
      // Locked is the bulk of most zones, so it stays faint.
      const alpha = s === "locked" ? (here ? 0.35 : 0.18) : here ? 0.85 : 0.45;
      part.SetColorTexture(r, g, b, alpha);
      part.SetSize(w, this.height);
      part.ClearAllPoints();
      part.SetPoint("TOPLEFT", this.row, "TOPLEFT", x, -1);
      x += w;
    }
    this.mark.SetShown(here);
  }
}
