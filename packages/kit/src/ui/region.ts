export class RegionBuilder<T extends Region> {
  constructor(readonly ref: T) {}

  size(width: number, height: number = width): this {
    this.ref.SetSize(width, height);
    return this;
  }

  point(point: FramePoint, x = 0, y = 0): this {
    this.ref.SetPoint(point, x, y);
    return this;
  }

  anchor(point: FramePoint, relativeTo: ScriptRegion, relativePoint: FramePoint = point, x = 0, y = 0): this {
    this.ref.SetPoint(point, relativeTo, relativePoint, x, y);
    return this;
  }

  /** Covers relativeTo, or the parent. SetAllPoints(nil) would cover the whole screen. */
  fill(relativeTo?: ScriptRegion): this {
    this.ref.SetAllPoints(relativeTo ?? (this.ref.GetParent() as ScriptRegion));
    return this;
  }

  alpha(value: number): this {
    this.ref.SetAlpha(value);
    return this;
  }

  shown(visible: boolean): this {
    this.ref.SetShown(visible);
    return this;
  }

  /** Escape hatch for anything the builder lacks; keeps the chain going. */
  with(fn: (this: void, ref: T) => void): this {
    fn(this.ref);
    return this;
  }

  done(): T {
    return this.ref;
  }
}
