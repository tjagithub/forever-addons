import { RegionBuilder } from "./region";

export class FrameBuilder<T extends Frame = Frame> extends RegionBuilder<T> {
  strata(strata: FrameStrata): this {
    this.ref.SetFrameStrata(strata);
    return this;
  }

  level(level: number): this {
    this.ref.SetFrameLevel(level);
    return this;
  }

  mouse(enabled = true): this {
    this.ref.EnableMouse(enabled);
    return this;
  }

  /** Left-drag moves the frame. */
  draggable(): this {
    const f = this.ref;
    f.SetMovable(true);
    f.EnableMouse(true);
    f.RegisterForDrag("LeftButton");
    f.SetScript("OnDragStart", () => f.StartMoving());
    f.SetScript("OnDragStop", () => f.StopMovingOrSizing());
    return this;
  }

  script(name: string, handler: AnyFn | undefined): this {
    this.ref.SetScript(name, handler);
    return this;
  }
}

export function frame(name?: string, parent: Frame = UIParent, template?: string): FrameBuilder {
  return new FrameBuilder(CreateFrame("Frame", name, parent, template));
}

export function button(name?: string, parent: Frame = UIParent, template?: string): FrameBuilder<Button> {
  return new FrameBuilder(CreateFrame("Button", name, parent, template));
}
