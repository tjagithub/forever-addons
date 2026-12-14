import { readable } from "@forever/kit/secret";
import { button, text, texture } from "@forever/kit/ui";
import { type Board, type Column, columns, type Lane } from "./board";
import { type Dot, MAP_H, MAP_W } from "./overview";
import type { Quests, Status } from "./graph";

export const NODE_W = 180, NODE_H = 34;
const GAP_X = 44, GAP_Y = 6, LANE_GAP = 16, TITLE_H = 18;
const COL = NODE_W + GAP_X, STUB = 90;
const DOT = 12, TEXT_X = 18, STEPS = 14;
const ROUND = "Interface\\CharacterFrame\\TempPortraitAlphaMask";

export const COLOURS: Record<Status, [number, number, number]> = {
  done: [0.2, 0.55, 0.2],
  ready: [0.85, 0.7, 0.1],
  active: [0.2, 0.4, 0.75],
  open: [0.75, 0.4, 0.1],
  locked: [0.25, 0.25, 0.25],
};

export interface Source {
  quests: Quests;
  title(this: void, id: number): string;
  sub(this: void, id: number): string;
  status(this: void, id: number): Status;
  hover(this: void, id: number, owner: Frame): void;
  click(this: void, id: number): void;
}

interface Node { btn: Button; ring: Texture; dot: Texture; title: FontString; sub: FontString }

/** A link leaves at x, y after the label, runs to its column's edge, then curves to the child's dot. */
interface Spot { x: number; y: number; edge: number; left: number }

export interface Drawn { columns: Column[]; dots: Dot[]; width: number; height: number }

/** Draws chains as trees, then the single quests in a grid, reusing its frames between draws. */
export class Tree {
  private nodes: Node[] = [];
  private lines: Line[] = [];
  private titles: { btn: Button; label: FontString }[] = [];
  private used = 0;
  private drawn = 0;
  private named = 0;
  /** Finished lanes the player has unfolded, by lane key. */
  private unfolded: Record<number, boolean> = {};

  constructor(private readonly canvas: Frame, private readonly grab: (this: void, f: Frame) => void) {}

  draw(b: Board, src: Source, mine: number, redraw: (this: void) => void): Drawn {
    for (const n of this.nodes) n.btn.Hide();
    for (const l of this.lines) l.Hide();
    for (const t of this.titles) t.btn.Hide();
    this.used = this.drawn = this.named = 0;
    const shown = (l: Lane) => l.done < l.cells.length || this.unfolded[l.key] === true;
    const cols = columns(b.lanes.filter((l) => shown(l)), mine, COL, STUB);
    const starts: Record<number, number> = {};
    for (const c of cols) starts[c.band] = c.x;
    const last = cols[cols.length - 1];
    const x = last.x + last.width;
    const dots: Dot[] = [];
    let y = 4;
    for (const lane of b.lanes) {
      const finished = lane.done === lane.cells.length;
      const open = shown(lane);
      let left: number | undefined;
      // A folded row may have no column of its own, so it starts at the edge.
      if (open) for (const c of lane.cells) left = math.min(left ?? x, starts[c.band] + c.sub * COL);
      this.title(lane, finished, left ?? 4, y, () => {
        this.unfolded[lane.key] = !open;
        redraw();
      });
      y += TITLE_H;
      if (!open) continue;
      const at: Record<number, Spot> = {};
      for (const c of lane.cells) {
        const nx = starts[c.band] + c.sub * COL, ny = y + c.row * (NODE_H + GAP_Y);
        at[c.id] = this.node(c.id, nx, ny, src);
        dots.push({ x: nx, y: ny, colour: COLOURS[src.status(c.id)] });
      }
      for (const [p, id] of lane.links) this.link(at[p], at[id], src.status(p) === "done");
      y += lane.rows * (NODE_H + GAP_Y) + LANE_GAP;
    }
    // Room to scroll the last quests out from under the overview map.
    const width = x + MAP_W, height = y + MAP_H;
    this.canvas.SetSize(width, height);
    return { columns: cols, dots, width, height };
  }

  private title(lane: Lane, finished: boolean, x: number, y: number, click: (this: void) => void): void {
    let t = this.titles[this.named];
    if (t === undefined) {
      const btn = button(undefined, this.canvas).size(COL * 2, TITLE_H).done();
      t = { btn, label: text(btn, "OVERLAY", "GameFontNormal").point("LEFT").justify("LEFT").done() };
      this.grab(btn);
    }
    this.titles[this.named++] = t;
    const levels = lane.from === lane.to ? tostring(lane.from) : lane.from + "-" + lane.to;
    const name = finished ? "|cff55bb55" + lane.title + "|r" : lane.title;
    t.label.SetText(string.format("%s  |cff999999levels %s, %d/%d|r", name, levels, lane.done, lane.cells.length));
    t.btn.ClearAllPoints();
    t.btn.SetPoint("TOPLEFT", this.canvas, "TOPLEFT", x, -y);
    t.btn.SetScript("OnClick", finished ? click : undefined);
    t.btn.Show();
  }

  private node(id: number, x: number, y: number, src: Source): Spot {
    const n = this.nodes[this.used] ?? this.create();
    this.nodes[this.used++] = n;
    const state = src.status(id);
    const [r, g, b] = COLOURS[state];
    // The brighter rim around a darker centre; locked dots stay hollow.
    n.ring.SetColorTexture(math.min(1, r * 1.6), math.min(1, g * 1.6), math.min(1, b * 1.6), 1);
    if (state === "locked") n.dot.SetColorTexture(0.08, 0.08, 0.08, 1);
    else n.dot.SetColorTexture(r, g, b, 1);
    n.title.SetText(src.title(id));
    n.sub.SetText(src.sub(id));
    n.btn.ClearAllPoints();
    n.btn.SetPoint("TOPLEFT", this.canvas, "TOPLEFT", x, -y);
    n.btn.SetScript("OnEnter", () => src.hover(id, n.btn));
    n.btn.SetScript("OnClick", () => src.click(id));
    n.btn.Show();
    const room = NODE_W - TEXT_X;
    const wide = math.min(room, (readable(n.title.GetStringWidth(), room) as number | undefined) ?? room);
    // Level with the dot, which sits beside the title.
    return { x: x + TEXT_X + wide + 5, y: y + 10, edge: x + NODE_W, left: x };
  }

  private create(): Node {
    const btn = button(undefined, this.canvas).size(NODE_W, NODE_H).done();
    btn.SetScript("OnLeave", () => GameTooltip.Hide());
    this.grab(btn);
    const ring = texture(btn, "ARTWORK").size(DOT, DOT).point("TOPLEFT", 0, -4).done();
    const dot = texture(btn, "OVERLAY").size(DOT - 4, DOT - 4).point("TOPLEFT", 2, -6).done();
    ring.SetMask(ROUND);
    dot.SetMask(ROUND);
    const title = text(btn, "OVERLAY", "GameFontHighlightSmall").point("TOPLEFT", TEXT_X, -4).size(NODE_W - TEXT_X, 12).justify("LEFT").done();
    const sub = text(btn, "OVERLAY", "GameFontDisableSmall").point("BOTTOMLEFT", TEXT_X, 3).size(NODE_W - TEXT_X, 11).justify("LEFT").done();
    return { btn, ring, dot, title, sub };
  }

  /** A cubic curve that leaves and arrives level, as d3's horizontal links do. */
  private link(from: Spot, to: Spot, done: boolean): void {
    this.line(from.x, from.y, from.edge, from.y, done);
    const x0 = from.edge, x1 = to.left, mid = (x0 + x1) / 2;
    let px = x0, py = from.y;
    for (const i of $range(1, STEPS)) {
      const t = i / STEPS, u = 1 - t;
      const x = u * u * u * x0 + 3 * u * u * t * mid + 3 * u * t * t * mid + t * t * t * x1;
      const y = from.y + (to.y - from.y) * t * t * (3 - 2 * t);
      this.line(px, py, x, y, done);
      px = x;
      py = y;
    }
  }

  private line(x0: number, y0: number, x1: number, y1: number, done: boolean): void {
    const l = this.lines[this.drawn] ?? this.canvas.CreateLine(undefined, "BACKGROUND");
    this.lines[this.drawn++] = l;
    l.SetThickness(2);
    if (done) l.SetColorTexture(0.3, 0.8, 0.3, 1);
    else l.SetColorTexture(0.55, 0.55, 0.55, 0.7);
    l.SetStartPoint("TOPLEFT", this.canvas, x0, -y0);
    l.SetEndPoint("TOPLEFT", this.canvas, x1, -y1);
    l.Show();
  }
}
