import { readable } from "@forever/kit/secret";

/** Returns a function that makes a frame pan the scroll area when it is left-dragged. */
export function panner(view: ScrollFrame, sideways: (this: void, x: number) => void): (this: void, f: Frame) => void {
  let x = 0, y = 0;
  const cursor = (): [number, number] => {
    const [cx, cy] = GetCursorPosition();
    const scale = (readable(view.GetEffectiveScale(), 1) as number | undefined) ?? 1;
    return [cx / scale, cy / scale];
  };
  const clamp = (v: number, max: MaybeSecret<number>) => math.max(0, math.min(v, readable(max, 0) ?? 0));
  const stop = () => view.SetScript("OnUpdate", undefined);
  const move = () => {
    if (!IsMouseButtonDown("LeftButton")) return stop();
    const [nx, ny] = cursor();
    sideways(clamp((readable(view.GetHorizontalScroll(), 0) ?? 0) - (nx - x), view.GetHorizontalScrollRange()));
    view.SetVerticalScroll(clamp((readable(view.GetVerticalScroll(), 0) ?? 0) + (ny - y), view.GetVerticalScrollRange()));
    x = nx;
    y = ny;
  };
  return (f) => {
    f.EnableMouse(true);
    f.RegisterForDrag("LeftButton");
    f.SetScript("OnDragStart", () => {
      [x, y] = cursor();
      view.SetScript("OnUpdate", move);
    });
    f.SetScript("OnDragStop", stop);
  };
}
