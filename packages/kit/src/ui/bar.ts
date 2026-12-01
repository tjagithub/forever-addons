import { FrameBuilder } from "./frame";

export class BarBuilder extends FrameBuilder<StatusBar> {
  texture(asset: string | number): this {
    this.ref.SetStatusBarTexture(asset);
    return this;
  }

  /** Accepts secret values: the client renders them, Lua never reads them. */
  range(min: MaybeSecret<number>, max: MaybeSecret<number>): this {
    this.ref.SetMinMaxValues(min, max);
    return this;
  }

  value(value: MaybeSecret<number>): this {
    this.ref.SetValue(value);
    return this;
  }

  color(r: number, g: number, b: number, a = 1): this {
    this.ref.SetStatusBarColor(r, g, b, a);
    return this;
  }
}

export function bar(name?: string, parent: Frame = UIParent): BarBuilder {
  return new BarBuilder(CreateFrame("StatusBar", name, parent));
}
