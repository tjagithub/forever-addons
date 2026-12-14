import type { Status } from "./graph";
import type { Chain } from "./graph";

const PROFESSIONS = ["Alchemy", "Blacksmithing", "Cooking", "Enchanting", "Engineering", "First Aid", "Fishing",
  "Herbalism", "Leatherworking", "Mining", "Skinning", "Tailoring"];

/** "Camping 101: Mining" shares a key with its other professions; any other quest only with its own name. */
export function keyOf(name: string): string {
  const [head, tail] = string.match(name, "^(.-):%s*(.+)$");
  return tail !== undefined && PROFESSIONS.includes(tail) ? (head as string) + ":" : name;
}

// Lower shows first. A repeat of one quest counts as done once any is; professions stay open until all are.
const SAME: Record<Status, number> = { ready: 1, active: 2, done: 3, open: 4, locked: 5 };
const FAMILY: Record<Status, number> = { ready: 1, active: 2, open: 3, done: 4, locked: 5 };

export interface Merged { chains: Chain[]; members: Record<number, number[] | undefined> }

function sorted(list: string[]): string {
  table.sort(list);
  return list.join(",");
}

/** Folds together look-alike quests: siblings within a chain, and chains of the same shape. */
export function merge(chains: Chain[], name: (this: void, id: number) => string, state: (this: void, id: number) => Status): Merged {
  const shapes: Record<string, number[][] | undefined> = {};
  const order: { groups: number[][]; chain: Chain }[] = [];
  for (const chain of chains) {
    const children: Record<number, string[] | undefined> = {};
    for (const id of chain.ids)
      for (const p of chain.parents[id] ?? []) (children[p] = children[p] ?? []).push(tostring(id));
    const siblings: Record<string, number[] | undefined> = {};
    const lines: { line: string; ids: number[] }[] = [];
    for (const id of chain.ids) {
      const parents = chain.parents[id] ?? [];
      const at = keyOf(name(id)) + "<" + sorted(parents.map((p) => tostring(p))) + ">" + sorted(children[id] ?? []);
      let group = siblings[at];
      if (group === undefined) {
        group = siblings[at] = [];
        const before = sorted(parents.map((p) => keyOf(name(p))));
        lines.push({ line: keyOf(name(id)) + "<" + before, ids: group });
      }
      group.push(id);
    }
    table.sort(lines, (a, b) => (a.line === b.line ? a.ids[0] < b.ids[0] : a.line < b.line));
    const shape = lines.map((l) => l.line).join("|");
    const known = shapes[shape];
    if (known === undefined) {
      const groups = lines.map((l) => l.ids);
      shapes[shape] = groups;
      order.push({ groups, chain });
    } else lines.forEach((l, i) => {
      for (const id of l.ids) known[i].push(id);
    });
  }
  const out: Merged = { chains: [], members: {} };
  for (const { groups, chain } of order) {
    const rep: Record<number, number> = {};
    const picks = groups.map((ids) => {
      const rank = ids.every((id) => name(id) === name(ids[0])) ? SAME : FAMILY;
      let best = ids[0];
      for (const id of ids) if (rank[state(id)] < rank[state(best)]) best = id;
      for (const id of ids) rep[id] = best;
      if (ids.length > 1) out.members[best] = ids;
      return best;
    });
    const parents: Record<number, number[] | undefined> = {};
    for (const id of chain.ids)
      for (const p of chain.parents[id] ?? []) {
        const list = (parents[rep[id]] = parents[rep[id]] ?? []);
        if (!list.includes(rep[p])) list.push(rep[p]);
      }
    table.sort(picks);
    out.chains.push({ ids: picks, parents });
  }
  return out;
}
