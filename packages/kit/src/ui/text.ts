import { RegionBuilder } from "./region";

export class TextBuilder extends RegionBuilder<FontString> {
  font(fontObject: string): this {
    this.ref.SetFontObject(fontObject);
    return this;
  }

  set(text: MaybeSecret<string>): this {
    this.ref.SetText(text);
    return this;
  }

  color(r: number, g: number, b: number, a = 1): this {
    this.ref.SetTextColor(r, g, b, a);
    return this;
  }

  justify(h: JustifyHorizontal, v?: JustifyVertical): this {
    this.ref.SetJustifyH(h);
    if (v) this.ref.SetJustifyV(v);
    return this;
  }
}

export function text(parent: Frame, layer: DrawLayer = "OVERLAY", fontObject = "GameFontNormal"): TextBuilder {
  return new TextBuilder(parent.CreateFontString(undefined, layer, fontObject));
}
