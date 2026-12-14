import { type Chain, layout, type Quests } from "./graph";

export const SPAN = 5;
export const bandOf = (level: number): number => math.floor(math.max(level, 1) / SPAN);
export const bandText = (band: number): string =>
  string.format("Levels %d-%d", math.max(band * SPAN, 1), band * SPAN + SPAN - 1);

export interface Cell { id: number; band: number; sub: number; row: number }
export interface Lane {
  key: number;
  title: string;
  story: boolean;
  cells: Cell[];
  links: [number, number][];
  rows: number;
  from: number;
  to: number;
  done: number;
}
export interface Board { lanes: Lane[] }
export interface Column { band: number; x: number; width: number }

export interface Hub { key: number; name: string }
export interface Info {
  name(this: void, id: number): string;
  done(this: void, id: number): boolean;
  hub(this: void, id: number): Hub;
}

const levelOf = (quests: Quests, id: number): number => {
  const q = quests[id]!;
  return q.level > 0 ? q.level : math.max(q.minLevel, 1);
};

/** A quest's level range, never left of what comes before it, and its step within that range. */
export function slots(chain: Chain, quests: Quests): Record<number, [number, number]> {
  const out: Record<number, [number, number] | undefined> = {};
  const open: Record<number, boolean> = {};
  const slot = (id: number): [number, number] => {
    const known = out[id];
    if (known !== undefined) return known;
    let band = bandOf(levelOf(quests, id));
    let sub = 0;
    if (open[id]) return [band, sub];
    open[id] = true;
    for (const p of chain.parents[id] ?? []) {
      const [b, s] = slot(p);
      if (b > band) {
        band = b;
        sub = s + 1;
      } else if (b === band) sub = math.max(sub, s + 1);
    }
    open[id] = false;
    return (out[id] = [band, sub]);
  };
  for (const id of chain.ids) slot(id);
  return out as Record<number, [number, number]>;
}

const lane = (key: number, title: string, story: boolean): Lane =>
  ({ key, title, story, cells: [], links: [], rows: 0, from: 999, to: 0, done: 0 });

function add(l: Lane, cell: Cell, quests: Quests, info: Info): void {
  const level = levelOf(quests, cell.id);
  l.cells.push(cell);
  l.from = math.min(l.from, level);
  l.to = math.max(l.to, level);
  l.rows = math.max(l.rows, cell.row + 1);
  if (info.done(cell.id)) l.done++;
}

function story(chain: Chain, quests: Quests, info: Info): Lane {
  const at = slots(chain, quests);
  let head = chain.ids[0];
  for (const id of chain.ids)
    if (chain.parents[id] === undefined && (chain.parents[head] !== undefined || levelOf(quests, id) < levelOf(quests, head))) head = id;
  const l = lane(head, info.name(head), true);
  for (const c of layout(chain).cells) {
    add(l, { id: c.id, band: at[c.id][0], sub: at[c.id][1], row: c.row }, quests, info);
    for (const p of chain.parents[c.id] ?? []) l.links.push([p, c.id]);
  }
  return l;
}

/** Unfinished before finished, storylines before single quests, each by starting level. */
function before(a: Lane, b: Lane): boolean {
  const ad = a.done === a.cells.length, bd = b.done === b.cells.length;
  if (ad !== bd) return bd;
  if (a.story !== b.story) return a.story;
  if (a.from !== b.from) return a.from < b.from;
  return a.key < b.key;
}

/** One lane per storyline and one per quest hub, over columns of level ranges. */
export function board(chains: Chain[], quests: Quests, info: Info): Board {
  const lanes: Lane[] = [];
  const hubs: Record<number, Lane | undefined> = {};
  const stacked: Record<string, number | undefined> = {};
  for (const chain of chains) {
    if (chain.ids.length > 1) {
      lanes.push(story(chain, quests, info));
      continue;
    }
    const id = chain.ids[0];
    const hub = info.hub(id);
    let l = hubs[hub.key];
    if (l === undefined) {
      l = hubs[hub.key] = lane(hub.key, hub.name, false);
      lanes.push(l);
    }
    const band = bandOf(levelOf(quests, id));
    const key = hub.key + ":" + band;
    const row = stacked[key] ?? 0;
    stacked[key] = row + 1;
    add(l, { id, band, sub: 0, row }, quests, info);
  }
  table.sort(lanes, before);
  return { lanes };
}

/** The level ranges with something showing, as wide as their steps; yours stays as a stub when empty. */
export function columns(lanes: Lane[], mine: number, step: number, stub: number): Column[] {
  const subs: Record<number, number | undefined> = {};
  let first = mine, last = mine;
  for (const l of lanes)
    for (const c of l.cells) {
      subs[c.band] = math.max(subs[c.band] ?? 0, c.sub + 1);
      first = math.min(first, c.band);
      last = math.max(last, c.band);
    }
  const out: Column[] = [];
  let x = 4;
  for (let band = first; band <= last; band++) {
    const n = subs[band];
    if (n === undefined && band !== mine) continue;
    const width = n === undefined ? stub : n * step;
    out.push({ band, x, width });
    x += width;
  }
  return out;
}
