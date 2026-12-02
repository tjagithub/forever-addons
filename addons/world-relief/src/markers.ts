import { texture } from "@forever/kit/ui";
import { cam, project, shown, zScale } from "./camera";
import { db } from "./config";
import { entrances, type Entrance } from "./dungeons";
import { members } from "./group";
import { player } from "./player";
import { ports } from "./ports";
import { Kind, quests, type Quest } from "./quests";
import { heightAt } from "./terrain";
import { waypoint } from "./waypoint";

interface Dot {
  outline: Texture;
  fill: Texture;
}

const ICONS: Record<Kind, [string, number]> = {
  [Kind.Offer]: ["Interface\\GossipFrame\\AvailableQuestIcon", 18],
  [Kind.Active]: ["Interface\\GossipFrame\\IncompleteQuestIcon", 14],
  [Kind.Done]: ["Interface\\GossipFrame\\ActiveQuestIcon", 18],
};
const HOVER = 10;
const GATE = 20;
const SKULL = "Interface\\TargetingFrame\\UI-TargetingFrame-Skull";
// IsOwned is missing from the generated GameTooltip type.
interface Owned {
  IsOwned(this: Owned, owner: Frame): boolean;
}
const tooltip = GameTooltip as unknown as Owned;

let layer: Frame;
let canvas: Frame;
let arrow: Texture;
let pin: Texture;
let pinX = 0;
let pinY = 0;
const dots: Dot[] = [];
const icons: Texture[] = [];
const gates: Texture[] = [];
// Screen centres of the placed quest and entrance icons, for hover tooltips.
const placed: (Quest | Entrance)[] = [];
const iconX: number[] = [];
const iconY: number[] = [];
let hovered: Quest | Entrance | undefined;

export function attachMarkers(top: Frame, base: Frame): void {
  layer = top;
  canvas = base;
  arrow = texture(top, "OVERLAY").size(24).done();
  arrow.SetTexture("Interface\\Minimap\\MinimapArrow");
  arrow.SetDrawLayer("OVERLAY", 7);
  pin = texture(top, "OVERLAY").done();
  pin.SetDrawLayer("OVERLAY", 6);
  if (C_Texture.GetAtlasInfo("Waypoint-MapPin-Tracked") !== undefined) pin.SetAtlas("Waypoint-MapPin-Tracked", true);
  else {
    pin.SetColorTexture(1, 0.82, 0, 1);
    pin.SetSize(8, 8);
  }
}

function placePin(): void {
  pin.Hide();
  if (!waypoint.known || waypoint.cont !== cam.cont) return;
  const [x, y, ok] = screen(waypoint.x, waypoint.y);
  if (!ok) return;
  pin.ClearAllPoints();
  pin.SetPoint("BOTTOM", canvas, "BOTTOMLEFT", x, y);
  pin.Show();
  pinX = x;
  pinY = y + (pin.GetHeight() as number) / 2;
}

/** True when a canvas point is on the waypoint pin. */
export function onPin(x: number, y: number): boolean {
  return pin.IsShown() && (x - pinX) ** 2 + (y - pinY) ** 2 < 14 * 14;
}

/** Screen position of a ground point and whether it is in front of the camera. */
function screen(x: number, y: number): LuaMultiReturn<[number, number, boolean]> {
  const z = shown(heightAt(cam.cont, x, y) ?? 0) * zScale();
  const [sx, sy, d] = project(x, y, z);
  return $multi(sx, sy, d >= 0.5);
}

function dot(i: number): Dot {
  let d = dots[i];
  if (d === undefined) {
    const outline = texture(layer, "OVERLAY").size(9).color(0, 0, 0, 0.9).done();
    outline.SetDrawLayer("OVERLAY", 1);
    const fill = texture(layer, "OVERLAY").size(7).color(1, 1, 1, 1).done();
    fill.SetDrawLayer("OVERLAY", 2);
    fill.SetPoint("CENTER", outline, "CENTER");
    d = { outline, fill };
    dots[i] = d;
  }
  return d;
}

function icon(i: number): Texture {
  let t = icons[i];
  if (t === undefined) {
    t = texture(layer, "OVERLAY").done();
    t.SetDrawLayer("OVERLAY", 4);
    icons[i] = t;
  }
  return t;
}

function gate(i: number): Texture {
  let t = gates[i];
  if (t === undefined) {
    t = texture(layer, "OVERLAY").size(GATE).done();
    t.SetDrawLayer("OVERLAY", 3);
    gates[i] = t;
  }
  return t;
}

/** Dungeon entrance and port icons; placed from index n on, returning the next free index. */
function placeEntrances(n: number): number {
  let used = 0;
  const lists = [db.data.dungeons ? entrances(cam.cont) : [], db.data.ports ? ports(cam.cont) : []];
  for (const list of lists) {
    for (const e of list) {
      const [x, y, ok] = screen(e.x, e.y);
      if (!ok) continue;
      const t = gate(used++);
      if (C_Texture.GetAtlasInfo(e.atlas) !== undefined) t.SetAtlas(e.atlas, false);
      else t.SetTexture(e.icon ?? SKULL);
      t.SetSize(GATE, GATE);
      t.ClearAllPoints();
      t.SetPoint("CENTER", canvas, "BOTTOMLEFT", x, y);
      t.Show();
      placed[n] = e;
      iconX[n] = x;
      iconY[n] = y;
      n++;
    }
  }
  for (let i = used; i < gates.length; i++) gates[i].Hide();
  return n;
}

function placeQuests(start: number): void {
  let n = start;
  let used = 0;
  for (const q of quests) {
    const [x, y, ok] = screen(q.x, q.y);
    if (!ok) continue;
    const [path, size] = ICONS[q.kind];
    const t = icon(used++);
    t.SetTexture(path);
    t.SetSize(size, size);
    t.ClearAllPoints();
    t.SetPoint("BOTTOM", canvas, "BOTTOMLEFT", x, y);
    t.Show();
    placed[n] = q;
    iconX[n] = x;
    iconY[n] = y + size / 2;
    n++;
  }
  for (let i = used; i < icons.length; i++) icons[i].Hide();
  for (let i = placed.length; i > n; i--) placed.pop();
}

/** Places the player arrow, group dots and quest icons against the camera of the last mesh draw. */
export function placeMarkers(): void {
  arrow.Hide();
  if (player.known && player.cont === cam.cont) {
    const [x, y, ok] = screen(player.x, player.y);
    if (ok) {
      arrow.ClearAllPoints();
      arrow.SetPoint("CENTER", canvas, "BOTTOMLEFT", x, y);
      arrow.SetRotation(player.facing - cam.yaw);
      arrow.Show();
    }
  }
  let n = 0;
  for (const m of members) {
    if (m.cont !== cam.cont) continue;
    const [x, y, ok] = screen(m.x, m.y);
    if (!ok) continue;
    const d = dot(n++);
    d.outline.ClearAllPoints();
    d.outline.SetPoint("CENTER", canvas, "BOTTOMLEFT", x, y);
    d.fill.SetVertexColor(m.r, m.g, m.b);
    d.outline.Show();
    d.fill.Show();
  }
  for (let i = n; i < dots.length; i++) {
    dots[i].outline.Hide();
    dots[i].fill.Hide();
  }
  placeQuests(placeEntrances(0));
  placePin();
}

function describe(p: Quest | Entrance): void {
  GameTooltip.SetOwner(canvas, "ANCHOR_CURSOR");
  if ("atlas" in p) {
    GameTooltip.SetText(p.name, 1, 1, 1);
    if (p.about !== "") GameTooltip.AddLine(p.about, 0.8, 0.8, 0.8, true);
    GameTooltip.Show();
    return;
  }
  const q = p;
  if (q.kind === Kind.Offer) {
    GameTooltip.SetText(q.name ?? "?", 1, 0.82, 0);
    if (q.line !== undefined && q.line !== q.name) GameTooltip.AddLine(q.line, 0.6, 0.6, 0.6);
  } else {
    GameTooltip.SetText(C_QuestLog.GetTitleForQuestID(q.id) ?? "?", 1, 0.82, 0);
    if (q.kind === Kind.Done) GameTooltip.AddLine("Ready to hand in", 0.5, 0.95, 0.4);
    else for (const o of C_QuestLog.GetQuestObjectives(q.id) ?? []) if (!o.finished) GameTooltip.AddLine(o.text, 1, 1, 1, true);
  }
  GameTooltip.Show();
}

/** Shows the tooltip of the quest icon nearest a canvas point, if one is close; undefined hides it. */
export function hoverMarkers(x?: number, y?: number): void {
  let best: Quest | Entrance | undefined;
  if (x !== undefined && y !== undefined) {
    let bestD = HOVER * HOVER;
    for (let i = 0; i < placed.length; i++) {
      const d = (iconX[i] - x) ** 2 + (iconY[i] - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = placed[i];
      }
    }
  }
  if (best === hovered) return;
  hovered = best;
  if (best !== undefined) describe(best);
  else if (tooltip.IsOwned(canvas)) GameTooltip.Hide();
}
