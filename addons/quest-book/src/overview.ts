import { readable } from "@forever/kit/secret";
import { frame, texture } from "@forever/kit/ui";

export const MAP_W = 180, MAP_H = 120;
export interface Dot { x: number; y: number; colour: [number, number, number]; star?: boolean }

const STAR = 14;

const num = (v: MaybeSecret<number> | undefined, other = 0): number => (readable(v as number, other) as number | undefined) ?? other;

/** A small map of the whole tree with the part in view boxed; click or drag it to move there. */
export class Overview {
  private readonly box: Frame;
  private readonly here: Texture;
  private readonly dots: Texture[] = [];
  private readonly stars: Texture[] = [];
  private width = 1;
  private height = 1;

  constructor(root: Frame, private readonly view: ScrollFrame, private readonly sideways: (this: void, x: number) => void) {
    this.box = frame(undefined, root).size(MAP_W, MAP_H).done();
    this.box.SetPoint("BOTTOMRIGHT", view, "BOTTOMRIGHT", -4, 4);
    this.box.SetFrameLevel(num(view.GetFrameLevel()) + 20);
    texture(this.box, "BACKGROUND").fill().color(0.6, 0.5, 0.25, 0.9);
    texture(this.box, "BORDER").size(MAP_W - 2, MAP_H - 2).point("TOPLEFT", 1, -1).color(0, 0, 0, 0.9);
    this.here = texture(this.box, "OVERLAY").color(1, 1, 1, 0.2).done();
    this.box.EnableMouse(true);
    const follow = () => {
      if (!IsMouseButtonDown("LeftButton")) return this.box.SetScript("OnUpdate", undefined);
      this.jump();
    };
    this.box.SetScript("OnMouseDown", () => {
      this.jump();
      this.box.SetScript("OnUpdate", follow);
    });
    view.HookScript("OnHorizontalScroll", () => this.mark());
    view.HookScript("OnVerticalScroll", () => this.mark());
    view.HookScript("OnSizeChanged", () => this.mark());
  }

  draw(dots: Dot[], width: number, height: number): void {
    this.width = width;
    this.height = height;
    for (const d of this.dots) d.Hide();
    for (const s of this.stars) s.Hide();
    let starred = 0;
    dots.forEach((dot, i) => {
      const d = this.dots[i] ?? texture(this.box, "ARTWORK").size(4, 2).done();
      this.dots[i] = d;
      d.SetColorTexture(dot.colour[0], dot.colour[1], dot.colour[2], 1);
      d.ClearAllPoints();
      d.SetPoint("TOPLEFT", this.box, "TOPLEFT", (dot.x / width) * MAP_W, -(dot.y / height) * MAP_H);
      d.Show();
      if (!dot.star) return;
      const s = this.stars[starred] ?? texture(this.box, "OVERLAY").size(STAR, STAR).done();
      this.stars[starred++] = s;
      s.SetAtlas("PetJournal-FavoritesIcon");
      s.ClearAllPoints();
      s.SetPoint("CENTER", this.box, "TOPLEFT", (dot.x / width) * MAP_W + 2, -(dot.y / height) * MAP_H - 1);
      s.Show();
    });
    this.mark();
  }

  /** Moves the box to what is in view; the map hides when everything fits anyway. */
  private mark(): void {
    const w = num(this.view.GetWidth(), this.width), h = num(this.view.GetHeight(), this.height);
    this.box.SetShown(this.width - MAP_W > w || this.height - MAP_H > h);
    const x = math.min(num(this.view.GetHorizontalScroll()) / this.width, 1);
    const y = math.min(num(this.view.GetVerticalScroll()) / this.height, 1);
    this.here.SetSize(math.max(4, math.min(w / this.width, 1 - x) * MAP_W), math.max(4, math.min(h / this.height, 1 - y) * MAP_H));
    this.here.ClearAllPoints();
    this.here.SetPoint("TOPLEFT", this.box, "TOPLEFT", x * MAP_W, -y * MAP_H);
  }

  /** Centres the view on the point under the cursor. */
  private jump(): void {
    const [cx, cy] = GetCursorPosition();
    const scale = num(this.box.GetEffectiveScale(), 1);
    const u = (cx / scale - num(this.box.GetLeft())) / MAP_W;
    const v = (num(this.box.GetTop()) - cy / scale) / MAP_H;
    const clamp = (at: number, max: MaybeSecret<number> | undefined) => math.max(0, math.min(at, num(max)));
    this.sideways(clamp(u * this.width - num(this.view.GetWidth()) / 2, this.view.GetHorizontalScrollRange()));
    this.view.SetVerticalScroll(clamp(v * this.height - num(this.view.GetHeight()) / 2, this.view.GetVerticalScrollRange()));
  }
}
