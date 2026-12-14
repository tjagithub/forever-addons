import { readable } from "@forever/kit/secret";
import { button, text, texture } from "@forever/kit/ui";
import { type Board, type Column, columns, type Lane } from "./board";
import { type Dot, MAP_H, MAP_W } from "./overview";
import type { Quests, Status } from "./graph";

export const NODE_W = 180, NODE_H = 34;
const GAP_X = 44, GAP_Y = 6, LANE_GAP = 16, TITLE_H = 24, BAR_H = 20;
const COL = NODE_W + GAP_X, STUB = 90;
const ICON = 16, TEXT_X = 30, STEPS = 14;
const ICONS: Record<Status, string> = {
  done: "Interface\\RaidFrame\\ReadyCheck-Ready",
  ready: "Interface\\GossipFrame\\ActiveQuestIcon",
  active: "Interface\\GossipFrame\\IncompleteQuestIcon",
  open: "Interface\\GossipFrame\\AvailableQuestIcon",
  locked: "Interface\\GossipFrame\\AvailableQuestIcon",
};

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
  /** Whether the card rewards a gear upgrade. */
  star(this: void, id: number): boolean;
  hover(this: void, id: number, owner: Frame): void;
  click(this: void, id: number): void;
}

interface Node { btn: Button; edge: Texture; stripe: Texture; icon: Texture; star: Texture; title: FontString; sub: FontString }
interface Title { btn: Button; label: FontString; fold: Texture; progress: Texture }

/** A link curves from a card's right side, at x and y, to the left side of its child's. */
interface Spot { x: number; y: number; left: number }

export interface Drawn { columns: Column[]; dots: Dot[]; width: number; height: number }

/** Draws chains as trees, then the single quests in a grid, reusing its frames between draws. */
export class Tree {
  private nodes: Node[] = [];
  private lines: Line[] = [];
  private titles: Title[] = [];
  private bands: Texture[] = [];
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
        dots.push({ x: nx, y: ny, colour: COLOURS[src.status(c.id)], star: src.star(c.id) });
      }
      for (const [p, id] of lane.links) this.link(at[p], at[id], src.status(p) === "done");
      y += lane.rows * (NODE_H + GAP_Y) + LANE_GAP;
    }
    // Room to scroll the last quests out from under the overview map.
    const width = x + MAP_W, height = y + MAP_H;
    this.canvas.SetSize(width, height);
    backdrop(this.canvas, this.bands, cols, mine, height);
    return { columns: cols, dots, width, height };
  }

  private title(lane: Lane, finished: boolean, x: number, y: number, click: (this: void) => void): void {
    let t = this.titles[this.named];
    if (t === undefined) {
      const btn = button(undefined, this.canvas).size(COL * 2, BAR_H).done();
      btn.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
      texture(btn, "BACKGROUND").fill().color(0.22, 0.14, 0.08, 0.85);
      const progress = texture(btn, "ARTWORK").point("BOTTOMLEFT").color(0.35, 0.8, 0.35, 0.9).done();
      const fold = texture(btn, "ARTWORK").size(14, 14).point("LEFT", 4, 0).done();
      t = { btn, fold, progress, label: text(btn, "OVERLAY", "GameFontNormal").justify("LEFT").done() };
      this.grab(btn);
    }
    this.titles[this.named++] = t;
    const levels = lane.from === lane.to ? tostring(lane.from) : lane.from + "-" + lane.to;
    const name = finished ? "|cff55bb55" + lane.title + "|r" : lane.title;
    t.label.SetText(string.format("%s  |cff999999levels %s, %d/%d|r", name, levels, lane.done, lane.cells.length));
    // Only finished rows fold away.
    t.fold.SetShown(finished);
    t.fold.SetTexture(this.unfolded[lane.key] ? "Interface\\Buttons\\UI-MinusButton-Up" : "Interface\\Buttons\\UI-PlusButton-Up");
    t.label.ClearAllPoints();
    t.label.SetPoint("LEFT", t.btn, "LEFT", finished ? 22 : 6, 0);
    t.progress.SetSize(math.max(1, (lane.done / lane.cells.length) * COL * 2), 2);
    t.progress.SetShown(lane.done > 0);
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
    const locked = state === "locked";
    n.edge.SetColorTexture(r, g, b, locked ? 0.5 : 0.9);
    n.stripe.SetColorTexture(math.min(1, r * 1.4), math.min(1, g * 1.4), math.min(1, b * 1.4), 1);
    n.icon.SetTexture(ICONS[state]);
    // A locked quest shows a greyed-out exclamation mark.
    n.icon.SetDesaturated(locked);
    n.btn.SetAlpha(locked ? 0.6 : 1);
    n.star.SetShown(src.star(id));
    n.title.SetText(src.title(id));
    n.sub.SetText(src.sub(id));
    n.btn.ClearAllPoints();
    n.btn.SetPoint("TOPLEFT", this.canvas, "TOPLEFT", x, -y);
    n.btn.SetScript("OnEnter", () => src.hover(id, n.btn));
    n.btn.SetScript("OnClick", () => src.click(id));
    n.btn.Show();
    return { x: x + NODE_W, y: y + NODE_H / 2, left: x };
  }

  private create(): Node {
    const btn = button(undefined, this.canvas).size(NODE_W, NODE_H).done();
    btn.SetScript("OnLeave", () => GameTooltip.Hide());
    btn.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
    this.grab(btn);
    const edge = texture(btn, "BACKGROUND").fill().done();
    texture(btn, "BORDER").size(NODE_W - 2, NODE_H - 2).point("TOPLEFT", 1, -1).color(0.09, 0.08, 0.07, 0.96);
    const stripe = texture(btn, "ARTWORK").size(3, NODE_H - 2).point("TOPLEFT", 1, -1).done();
    const icon = texture(btn, "ARTWORK").size(ICON, ICON).point("LEFT", 8, 0).done();
    const title = text(btn, "OVERLAY", "GameFontHighlightSmall").point("TOPLEFT", TEXT_X, -5).size(NODE_W - TEXT_X - 4, 12).justify("LEFT").done();
    const sub = text(btn, "OVERLAY", "GameFontDisableSmall").point("BOTTOMLEFT", TEXT_X, 4).size(NODE_W - TEXT_X - 4, 11).justify("LEFT").done();
    const star = texture(btn, "OVERLAY").size(18, 18).point("TOPRIGHT", 6, 6).done();
    star.SetAtlas("PetJournal-FavoritesIcon");
    return { btn, edge, stripe, icon, star, title, sub };
  }

  /** A cubic curve that leaves and arrives level, as d3's horizontal links do. */
  private link(from: Spot, to: Spot, done: boolean): void {
    const x0 = from.x, x1 = to.left, mid = (x0 + x1) / 2;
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

/** Shades the level columns behind the tree, yours in gold. */
function backdrop(canvas: Frame, pool: Texture[], cols: Column[], mine: number, height: number): void {
  for (const t of pool) t.Hide();
  cols.forEach((c, i) => {
    const t = pool[i] ?? texture(canvas, "BACKGROUND").done();
    pool[i] = t;
    // Under the links, which share this layer.
    t.SetDrawLayer("BACKGROUND", -8);
    if (c.band === mine) t.SetColorTexture(1, 0.75, 0.1, 0.09);
    else t.SetColorTexture(1, 1, 1, i % 2 === 0 ? 0.04 : 0.015);
    t.SetSize(c.width - 4, height);
    t.ClearAllPoints();
    t.SetPoint("TOPLEFT", canvas, "TOPLEFT", c.x - 2, 0);
    t.Show();
  });
}
