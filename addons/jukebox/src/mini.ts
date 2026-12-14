import { readable } from "@forever/kit/secret";
import { button, frame, text, texture } from "@forever/kit/ui";

/** Where the miniplayer sits; keep it in SavedVariables. */
export interface Spot {
  point: string;
  x: number;
  y: number;
}

export interface MiniActions {
  previous: (this: void) => void;
  toggle: (this: void) => void;
  next: (this: void) => void;
  open: (this: void) => void;
}

/** A small movable strip with the track's name and time and the three transport buttons. */
export class Mini {
  readonly root: Frame;
  private readonly title: FontString;
  private readonly time: FontString;
  private readonly play: Button;

  constructor(actions: MiniActions, tick: (this: void) => string) {
    const root = frame("JukeboxMiniFrame", UIParent).size(240, 52).strata("MEDIUM").draggable().done();
    this.root = root;
    root.SetClampedToScreen(true);
    root.Hide();
    texture(root, "BACKGROUND").fill().color(0.05, 0.04, 0.03, 0.85);
    const edge = texture(root, "BORDER").color(0.8, 0.62, 0.25, 0.9).done();
    edge.SetPoint("TOPLEFT");
    edge.SetPoint("TOPRIGHT");
    edge.SetHeight(2);

    // Clicking the name opens the full window.
    const name = button(undefined, root).point("TOPLEFT", 8, -6).point("TOPRIGHT", -24, -6).done();
    name.SetHeight(16);
    name.SetScript("OnClick", actions.open);
    this.title = text(name, "OVERLAY", "GameFontNormalSmall").point("LEFT").point("RIGHT").justify("LEFT").done();
    this.title.SetHeight(16);

    const close = CreateFrame("Button", undefined, root, "UIPanelCloseButton");
    close.SetSize(20, 20);
    close.SetPoint("TOPRIGHT", -2, -4);
    close.SetScript("OnClick", () => root.Hide());

    const control = (label: string, x: number, width: number, fn: (this: void) => void) => {
      const b = button(undefined, root, "UIPanelButtonTemplate").size(width, 20).point("BOTTOMLEFT", x, 6).done();
      b.SetText(label);
      b.SetScript("OnClick", fn);
      return b;
    };
    control("<<", 8, 32, actions.previous);
    this.play = control("Stop", 42, 52, actions.toggle);
    control(">>", 96, 32, actions.next);
    this.time = text(root, "OVERLAY", "GameFontHighlightSmall").point("BOTTOMRIGHT", -8, 10).done();
    root.SetScript("OnUpdate", () => this.time.SetText(tick()));
  }

  /** Restores the strip to spot, then saves later drags into it. */
  bind(spot: Spot): void {
    const root = this.root;
    root.ClearAllPoints();
    root.SetPoint(spot.point as FramePoint, UIParent, spot.point as FramePoint, spot.x, spot.y);
    root.HookScript("OnDragStop", () => {
      const [point, , , x, y] = root.GetPoint();
      spot.point = readable(point, "CENTER") ?? "CENTER";
      spot.x = readable(x, 0) ?? 0;
      spot.y = readable(y, 0) ?? 0;
    });
  }

  draw(title: string | undefined): void {
    this.title.SetText(title ?? "Nothing playing");
    this.play.SetText(title === undefined ? "Play" : "Stop");
  }
}
