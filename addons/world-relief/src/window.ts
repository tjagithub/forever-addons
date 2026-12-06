import { readable } from "@forever/kit/secret";
import { frame, text, texture } from "@forever/kit/ui";
import { cam, easeZoom, pan, setDist, setPitch, unproject } from "./camera";
import { BG, clamp, db } from "./config";
import { attachMarkers, hoverMarkers, onPin, placeMarkers } from "./markers";
import { Change } from "./player";
import { BANDS } from "./depth";
import { attach, draw, zoneDetail } from "./render";
import { attachBuildings } from "./buildings";
import { drawObjects } from "./objects";
import { attachTrees } from "./trees";
import { YARDS_PER_SUB } from "./terrain";
import { clearWaypoint } from "@forever/kit/map";
import { describePoint, setWaypoint, waypointYards } from "./waypoint";
import { routeNote } from "./route";
import { zone } from "./zone";

const NAMES: Record<number, string> = { [0]: "Eastern Kingdoms", [1]: "Kalimdor" };

// A passive HUD panel on the minimap's strata: Escape leaves it alone, and its chrome shows only on hover.
export const root = frame("WorldReliefFrame", UIParent).strata("LOW").done();
root.SetMovable(true);
root.SetClampedToScreen(true);
root.SetDontSavePosition(true);
root.Hide();
texture(root, "BACKGROUND").fill().color(0, 0, 0, 0.85);

const canvas = frame(undefined, root).done();
canvas.SetPoint("TOPLEFT", 2, -2);
canvas.SetPoint("BOTTOMRIGHT", -2, 2);
canvas.SetClipsChildren(true);
canvas.EnableMouse(true);
canvas.EnableMouseWheel(true);
texture(canvas, "BACKGROUND").fill().color(BG[0], BG[1], BG[2], 1).done().SetDrawLayer("BACKGROUND", -8);
attach(canvas);
attachTrees(canvas);
attachBuildings(canvas);

// Child frames draw above every canvas texture whatever its layer.
const top = frame(undefined, canvas).done();
top.SetAllPoints(canvas);
top.SetFrameLevel((canvas.GetFrameLevel() as number) + BANDS + 2);
attachMarkers(top, canvas);
const info = text(top, "OVERLAY", "GameFontHighlightSmall").point("BOTTOMLEFT", 6, 6).done();
info.SetJustifyH("LEFT");
const coords = text(top, "OVERLAY", "GameFontHighlightSmall").point("BOTTOMRIGHT", -22, 6).done();
coords.SetJustifyH("RIGHT");

const chrome = frame(undefined, root).done();
chrome.SetAllPoints(root);
chrome.SetFrameLevel((canvas.GetFrameLevel() as number) + 10);
chrome.Hide();
const handle = frame(undefined, chrome).done();
handle.SetPoint("TOPLEFT", 2, -2);
handle.SetPoint("TOPRIGHT", -2, -2);
handle.SetHeight(20);
texture(handle, "BACKGROUND").fill().color(0, 0, 0, 0.6);
text(handle, "OVERLAY", "GameFontNormalSmall").point("LEFT", 6, 0).done().SetText("World Relief");
handle.RegisterForDrag("LeftButton");
handle.SetScript("OnDragStart", () => {
  if (!db.data.locked) root.StartMoving();
});
handle.SetScript("OnDragStop", () => remember());
const close = CreateFrame("Button", undefined, handle, "UIPanelCloseButton");
close.SetSize(22, 22);
close.SetPoint("RIGHT", 1, 0);
close.SetScript("OnClick", () => root.Hide());
export const cog = CreateFrame("Button", undefined, handle);
cog.SetSize(14, 14);
cog.SetPoint("RIGHT", close, "LEFT", -2, 0);
cog.SetNormalTexture("Interface\\Buttons\\UI-OptionsButton");
cog.SetHighlightTexture("Interface\\Buttons\\UI-Common-MouseHilight");

root.SetResizable(true);
root.SetResizeBounds(200, 150, 2400, 1600);
const grip = CreateFrame("Button", undefined, chrome);
grip.SetSize(16, 16);
grip.SetPoint("BOTTOMRIGHT", -2, 2);
grip.SetNormalTexture("Interface\\ChatFrame\\UI-ChatIM-SizeGrabber-Up");
grip.SetHighlightTexture("Interface\\ChatFrame\\UI-ChatIM-SizeGrabber-Highlight");
grip.SetPushedTexture("Interface\\ChatFrame\\UI-ChatIM-SizeGrabber-Down");
grip.SetScript("OnMouseDown", () => root.StartSizing("BOTTOMRIGHT"));
grip.SetScript("OnMouseUp", () => remember());
root.SetScript("OnSizeChanged", () => invalidate());

let dirty = true;
let markersDirty = false;
let dragging: string | undefined;
let lastX = 0;
let lastY = 0;

export function invalidate(): void {
  dirty = true;
}

/** Locked: the header no longer moves the panel and the resize grip is gone. */
export function applyLock(): void {
  handle.EnableMouse(!db.data.locked);
  grip.SetShown(!db.data.locked);
}

export function resize(): void {
  root.SetSize(clamp("width", db.data.width), clamp("height", db.data.height));
  dirty = true;
}

export function place(): void {
  root.ClearAllPoints();
  root.SetPoint(db.data.point as FramePoint, UIParent, db.data.rel as FramePoint, db.data.x, db.data.y);
}

/** Saves where the window ended up after a move or resize. */
function remember(): void {
  root.StopMovingOrSizing();
  const [point, , rel, x, y] = root.GetPoint();
  db.data.point = readable(point, "CENTER") ?? "CENTER";
  db.data.rel = readable(rel, db.data.point) ?? db.data.point;
  db.data.x = readable(x, 0) ?? 0;
  db.data.y = readable(y, 0) ?? 0;
  db.data.width = math.floor((root.GetWidth() as number) + 0.5);
  db.data.height = math.floor((root.GetHeight() as number) + 0.5);
}

root.SetScript("OnShow", () => {
  db.data.shown = true;
});
root.SetScript("OnHide", () => {
  db.data.shown = false;
  dragging = undefined;
  hoverMarkers();
});

function cursor(): LuaMultiReturn<[number, number]> {
  const [x, y] = GetCursorPosition();
  const s = UIParent.GetEffectiveScale() as number;
  return $multi(x / s, y / s);
}

/** Cursor position inside the canvas. */
function local(): LuaMultiReturn<[number, number]> {
  const [x, y] = cursor();
  return $multi(x - (canvas.GetLeft() as number), y - (canvas.GetBottom() as number));
}

/** Ctrl-click: a waypoint on the ground there, or clears the one under the cursor. */
function ctrlClick(): void {
  const [lx, ly] = local();
  if (onPin(lx, ly)) {
    clearWaypoint();
    return;
  }
  const [x, y, ok] = unproject(lx, ly);
  const why = ok ? setWaypoint(cam.cont, x, y) : "no ground there";
  if (why !== undefined) print(`World Relief: ${why}`);
}

canvas.SetScript("OnMouseDown", (_self, button) => {
  if (button === "LeftButton" && IsControlKeyDown()) ctrlClick();
  else if (button === "MiddleButton") {
    cam.follow = true;
    dirty = true;
  } else if (button === "LeftButton" || button === "RightButton") {
    dragging = button;
    [lastX, lastY] = cursor();
  }
});
canvas.SetScript("OnMouseUp", () => {
  dragging = undefined;
  db.data.yaw = cam.yaw;
});
canvas.SetScript("OnMouseWheel", (_self, delta) => {
  setDist(db.data.zoom * (delta > 0 ? 0.85 : 1 / 0.85));
});

function mouse(): void {
  if (dragging === undefined) return;
  const [x, y] = cursor();
  const mx = x - lastX;
  const my = y - lastY;
  if (mx === 0 && my === 0) return;
  lastX = x;
  lastY = y;
  if (dragging === "LeftButton") {
    if (!db.data.rotate) cam.yaw += mx * 0.01;
    setPitch(db.data.pitch - my * 0.01);
  } else {
    pan(mx, my);
  }
  dirty = true;
}

let pointX = -1;
let pointY = -1;
let drawn = 0;
let pointDrawn = -1;
/** Map coordinates of the ground under the cursor, read again only when the cursor or the view changes. */
function pointAt(x?: number, y?: number): void {
  if (x === undefined || y === undefined) {
    if (pointX >= 0) coords.SetText("");
    pointX = -1;
    return;
  }
  if (x === pointX && y === pointY && drawn === pointDrawn) return;
  pointX = x;
  pointY = y;
  pointDrawn = drawn;
  const [gx, gy, ok] = unproject(x, y);
  const where = ok ? describePoint(cam.cont, gx, gy) : undefined;
  coords.SetText(where === undefined ? "" : `${where}\n|cff999999ctrl-click: waypoint|r`);
}

let wait = 0;
let shownAlpha = -1;
let stats = false;
let redraws = 0;
let second = 0;
let perf = "";

/** Toggles a readout of cells, objects, redraws a second and milliseconds a redraw. */
export function toggleStats(): boolean {
  stats = !stats;
  perf = "";
  dirty = true;
  return stats;
}
/** Throttled redraw: the mesh is rebuilt only when the camera moved; markers alone move cheaply. */
export function tick(elapsed: number, change: Change): void {
  const hover = dragging === undefined && readable(root.IsMouseOver(), false) === true;
  if (hover !== chrome.IsShown()) chrome.SetShown(hover);
  // Full opacity under the mouse, so the map is easy to read while you use it.
  const alpha = hover || dragging !== undefined ? 1 : db.data.alpha;
  if (alpha !== shownAlpha) {
    root.SetAlpha(alpha);
    shownAlpha = alpha;
  }
  mouse();
  if (hover) {
    const [x, y] = local();
    hoverMarkers(x, y);
    pointAt(x, y);
  } else {
    hoverMarkers();
    pointAt();
  }
  if (easeZoom(elapsed) || change === Change.Mesh) dirty = true;
  else if (change === Change.Markers) markersDirty = true;
  wait -= elapsed;
  second += elapsed;
  if (dirty && wait <= 0) {
    wait = 1 / db.data.redraws;
    dirty = false;
    markersDirty = true;
    const w = canvas.GetWidth() as number;
    const h = canvas.GetHeight() as number;
    const t0 = debugprofilestop();
    const cells = draw(w, h);
    const objects = drawObjects(w, h);
    redraws++;
    if (stats && second >= 1) {
      perf = `\n|cff999999${cells} cells, ${objects} objects, ${redraws} redraws/s, ${math.floor((debugprofilestop() - t0) * 10) / 10} ms|r`;
      redraws = 0;
      second = 0;
    }
    drawn++;
    const step = zoneDetail();
    const detail = step === undefined ? "" : `  |cff999999${zone.name}: ${math.floor(step * YARDS_PER_SUB + 0.5)} yd|r`;
    const yards = waypointYards();
    const way = yards === undefined ? "" : `  |cffffd100waypoint ${math.floor(yards + 0.5)} yd|r`;
    info.SetText(`${NAMES[cam.cont] ?? ""}${detail}${way}${routeNote()}${cam.follow ? "" : "  |cff999999middle-click: follow|r"}${perf}`);
  }
  if (markersDirty) {
    markersDirty = false;
    placeMarkers();
  }
}
