import { RegionBuilder } from "./region";

export class TextureBuilder extends RegionBuilder<Texture> {
  file(asset: string | number): this {
    this.ref.SetTexture(asset);
    return this;
  }

  color(r: number, g: number, b: number, a = 1): this {
    this.ref.SetColorTexture(r, g, b, a);
    return this;
  }

  coords(left: number, right: number, top: number, bottom: number): this {
    this.ref.SetTexCoord(left, right, top, bottom);
    return this;
  }
}

export function texture(parent: Frame, layer: DrawLayer = "ARTWORK"): TextureBuilder {
  return new TextureBuilder(parent.CreateTexture(undefined, layer));
}
