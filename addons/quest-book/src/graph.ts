/** A quest as the book needs it: all of `all` and one of `any` come first. */
export interface Quest {
  id: number;
  zone: number;
  level: number;
  minLevel: number;
  all: number[];
  any: number[];
  /** Quests this one leads to without being required: chain next steps and breadcrumbs. */
  leads: number[];
}

export type Quests = Record<number, Quest | undefined>;

export interface Chain {
  ids: number[];
  parents: Record<number, number[] | undefined>;
}

export interface Cell { id: number; col: number; row: number }
export interface Layout { cells: Cell[]; cols: number; rows: number }

function link(parents: Record<number, number[] | undefined>, from: number, to: number): void {
  const list = parents[to] ?? [];
  parents[to] = list;
  if (from !== to && !list.includes(from)) list.push(from);
}

/** Groups quests joined by any link; a quest with no links is a chain of one. ids must be ascending. */
export function chains(quests: Quests, ids: number[]): Chain[] {
  const parents: Record<number, number[] | undefined> = {};
  const near: Record<number, number[] | undefined> = {};
  const join = (from: number, to: number) => {
    if (quests[from] === undefined || quests[to] === undefined) return;
    link(parents, from, to);
    link(near, from, to);
    link(near, to, from);
  };
  for (const id of ids) {
    const q = quests[id]!;
    for (const p of q.all) join(p, id);
    for (const p of q.any) join(p, id);
    for (const n of q.leads) join(id, n);
  }
  const seen: Record<number, boolean> = {};
  const out: Chain[] = [];
  for (const id of ids) {
    if (seen[id]) continue;
    seen[id] = true;
    const group = [id];
    for (let i = 0; i < group.length; i++)
      for (const n of near[group[i]] ?? [])
        if (!seen[n]) {
          seen[n] = true;
          group.push(n);
        }
    out.push({ ids: group, parents });
  }
  return out;
}

/** Left to right: a quest sits one column after its latest parent, and level with its first child. */
export function layout(chain: Chain): Layout {
  const children: Record<number, number[] | undefined> = {};
  for (const id of chain.ids) for (const p of chain.parents[id] ?? []) link(children, id, p);
  const depth: Record<number, number | undefined> = {};
  const open: Record<number, boolean> = {};
  // The open set breaks the loops that bad data can hold.
  const col = (id: number): number => {
    const known = depth[id];
    if (known !== undefined) return known;
    if (open[id]) return 0;
    open[id] = true;
    let d = 0;
    for (const p of chain.parents[id] ?? []) d = math.max(d, col(p) + 1);
    open[id] = false;
    depth[id] = d;
    return d;
  };
  const row: Record<number, number | undefined> = {};
  const placed: Record<number, boolean> = {};
  const cells: Cell[] = [];
  let rows = 0;
  let cols = 0;
  const place = (id: number): void => {
    if (placed[id]) return;
    placed[id] = true;
    let first: number | undefined;
    for (const c of children[id] ?? []) {
      const fresh = !placed[c];
      place(c);
      if (fresh) first = first ?? row[c];
    }
    const r = first ?? rows++;
    row[id] = r;
    const c = col(id);
    cols = math.max(cols, c + 1);
    cells.push({ id, col: c, row: r });
  };
  for (const id of chain.ids) if (col(id) === 0) place(id);
  for (const id of chain.ids) place(id);
  return { cells, cols, rows };
}

export type Status = "done" | "active" | "ready" | "open" | "locked";

export interface Progress {
  done(this: void, id: number): boolean;
  onQuest(this: void, id: number): boolean;
  complete(this: void, id: number): boolean;
  level: number;
}

export function status(q: Quest, quests: Quests, p: Progress): Status {
  if (p.done(q.id)) return "done";
  if (p.onQuest(q.id)) return p.complete(q.id) ? "ready" : "active";
  if (p.level < q.minLevel) return "locked";
  for (const id of q.all) if (quests[id] !== undefined && !p.done(id)) return "locked";
  let known = false;
  for (const id of q.any) {
    if (quests[id] === undefined) continue;
    if (p.done(id)) return "open";
    known = true;
  }
  return known ? "locked" : "open";
}
