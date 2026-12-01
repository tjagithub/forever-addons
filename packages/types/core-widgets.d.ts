interface ScriptRegion {
  SetPoint(point: FramePoint, offsetX?: number, offsetY?: number): void;
  SetPoint(point: FramePoint, relativeTo: ScriptRegion | string | undefined, relativePoint?: FramePoint, offsetX?: number, offsetY?: number): void;
  /** Passing nil anchors to the screen, not the parent. */
  SetAllPoints(relativeTo?: ScriptRegion | string, doResize?: boolean): void;
}

interface TextureBase {
  SetTexture(asset?: string | number, wrapModeHorizontal?: string, wrapModeVertical?: string, filterMode?: string): boolean;
}

interface StatusBar {
  SetStatusBarTexture(asset: string | number | Texture): void;
}

interface FontString {
  SetFontObject(font: Font | string): void;
}

// Legacy tooltip methods Blizzard's API docs leave out.
interface GameTooltip {
  NumLines(): number;
  ClearLines(): void;
  AddLine(text: string, r?: number, g?: number, b?: number, wrap?: boolean): void;
  AddDoubleLine(left: string, right: string, lr?: number, lg?: number, lb?: number, rr?: number, rg?: number, rb?: number): void;
  SetOwner(owner: Frame, anchor?: string, x?: number, y?: number): void;
  SetHyperlink(link: string): void;
  /** Count of money frames FrameXML has shown on this tooltip. */
  shownMoneyFrames?: number;
}
