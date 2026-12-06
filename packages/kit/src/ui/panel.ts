import { readable } from "../secret";
import { button, frame } from "./frame";
import { text } from "./text";

/** Where a panel sits and how big it is; keep it in SavedVariables. */
export interface PanelGeometry {
  point: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** A movable, resizable Blizzard-style window with a title and close button; Escape closes it. */
export class Panel {
  readonly root: Frame;
  private geo?: PanelGeometry;

  constructor(name: string, title: string, minWidth = 400, minHeight = 240) {
    const root = frame(name, UIParent, "BasicFrameTemplateWithInset").strata("HIGH").draggable().done();
    this.root = root;
    root.SetClampedToScreen(true);
    root.SetResizable(true);
    root.SetResizeBounds(minWidth, minHeight, 2400, 1600);
    root.Hide();
    (_G["UISpecialFrames"] as string[]).push(name);
    text(root, "OVERLAY", "GameFontNormal").point("TOP", 0, -5).set(title);

    const grip = CreateFrame("Button", undefined, root);
    grip.SetSize(16, 16);
    grip.SetPoint("BOTTOMRIGHT", -3, 3);
    grip.SetNormalTexture("Interface\\ChatFrame\\UI-ChatIM-SizeGrabber-Up");
    grip.SetHighlightTexture("Interface\\ChatFrame\\UI-ChatIM-SizeGrabber-Highlight");
    grip.SetScript("OnMouseDown", () => root.StartSizing("BOTTOMRIGHT"));
    grip.SetScript("OnMouseUp", () => this.remember());
    root.HookScript("OnDragStop", () => this.remember());
  }

  /** Restores the window from geo, then saves later moves and resizes into it. */
  bind(geo: PanelGeometry): this {
    this.geo = geo;
    this.root.SetSize(geo.width, geo.height);
    this.root.ClearAllPoints();
    this.root.SetPoint(geo.point as FramePoint, UIParent, geo.point as FramePoint, geo.x, geo.y);
    return this;
  }

  /** A vertical scroll area on the panel; its child keeps the area's width. Anchor the ScrollFrame yourself. */
  scroll(): [ScrollFrame, Frame] {
    const s = CreateFrame("ScrollFrame", undefined, this.root, "UIPanelScrollFrameTemplate");
    const child = frame(undefined, s).size(10, 10).done();
    s.SetScrollChild(child);
    s.SetScript("OnSizeChanged", () => child.SetWidth(readable(s.GetWidth(), 10) as number));
    return [s, child];
  }

  /** A standard button along the bottom edge, x from the right. */
  action(label: string, x: number, fn: (this: void) => void, width = 96): Button {
    const b = button(undefined, this.root, "UIPanelButtonTemplate").size(width, 22).point("BOTTOMRIGHT", x, 12).done();
    b.SetText(label);
    b.SetScript("OnClick", fn);
    return b;
  }

  private remember(): void {
    const root = this.root;
    root.StopMovingOrSizing();
    const g = this.geo;
    if (g === undefined) return;
    const [point, , , x, y] = root.GetPoint();
    g.point = readable(point, "CENTER") ?? "CENTER";
    g.x = readable(x, 0) ?? 0;
    g.y = readable(y, 0) ?? 0;
    g.width = math.floor((readable(root.GetWidth(), g.width) as number) + 0.5);
    g.height = math.floor((readable(root.GetHeight(), g.height) as number) + 0.5);
  }
}

export function panel(name: string, title: string, minWidth?: number, minHeight?: number): Panel {
  return new Panel(name, title, minWidth, minHeight);
}
