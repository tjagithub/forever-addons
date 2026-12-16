// Generates src/drops-data.ts, quest item drop chances, from a VMaNGOS world database (see bake.ts).
// Usage: bun tools/drops.ts <path to mangos.sqlite>
import { Database } from "bun:sqlite";
import { writeFileSync } from "node:fs";

const PATCH = 10;
// Below this percentage an item that also drops outside its quest is a world drop, not worth a line.
const MIN_WORLD = 1;
const TOP = 3;
// An item this many kinds of mob drop is a world drop; naming the best few says nothing.
const MANY = 60;
// A mob needs this many spawn points (or one per item needed) before a farming estimate relies on it.
const FARMABLE = 5;
const db = new Database(process.argv[2], { readonly: true });

interface Row { entry: number; item: number; chance: number; grp: number; ref: number; rolls: number }
type Table = Map<number, Row[]>;

function loot(table: string): Table {
  const out: Table = new Map();
  const rows = db
    .query(`SELECT entry, item, ChanceOrQuestChance chance, groupid grp, mincountOrRef ref, maxcount rolls
      FROM ${table} WHERE patch_min <= ${PATCH} AND patch_max >= ${PATCH}`)
    .all() as Row[];
  for (const r of rows) out.set(r.entry, [...(out.get(r.entry) ?? []), r]);
  return out;
}
const creatureLoot = loot("creature_loot_template");
const refLoot = loot("reference_loot_template");

/** Newest row per entry at or before PATCH. */
function latest<T extends { entry: number }>(cols: string, table: string): Map<number, T> {
  const rows = db.query(`SELECT entry, ${cols} FROM ${table} WHERE patch <= ${PATCH} ORDER BY patch`).all() as T[];
  return new Map(rows.map((r) => [r.entry, r]));
}

/** Items each quest asks for, including the parts its items are made from. */
const questItems = new Map<number, number[]>();
const wanted = new Set<number>();
/** Items each quest hands in and how many, less those the player already holds on accepting it. */
const turnIns = new Map<number, { item: number; count: number }[]>();
const starts = latest<{ entry: number; quest: number }>("start_quest quest", "item_template");
const FIELDS = [1, 2, 3, 4].flatMap((i) => [`ReqItemId${i}`, `ReqSourceId${i}`]);
for (const [id, q] of latest<{ entry: number } & Record<string, number>>(
  [...FIELDS, ...[1, 2, 3, 4].map((i) => `ReqItemCount${i}`), "SrcItemId"].join(", "), "quest_template")) {
  const items = [...new Set(FIELDS.map((f) => q[f]).filter((x) => x > 0))];
  questItems.set(id, items);
  for (const i of items) wanted.add(i);
  turnIns.set(id, [1, 2, 3, 4].map((i) => ({ item: q[`ReqItemId${i}`], count: q[`ReqItemCount${i}`] }))
    .filter((t) => t.item > 0 && t.item !== q.SrcItemId && starts.get(t.item)?.quest !== id));
}

/** p: chance of at least one. mean: average number per kill. */
interface Yield { p: number; mean: number }

// What one kill yields of each wanted item. As the server rolls: plain rows and references on their own, each group once.
function chances(rows: Row[], group: number, depth = 0): Map<number, Yield> {
  const out = new Map<number, Yield>();
  const hit = (item: number, p: number, mean: number) => {
    const had = out.get(item) ?? { p: 0, mean: 0 };
    out.set(item, { p: 1 - (1 - had.p) * (1 - Math.min(p, 1)), mean: had.mean + mean });
  };
  // For an item row ref and rolls are the smallest and largest stack.
  const drop = (r: Row, p: number) => { if (wanted.has(r.item)) hit(r.item, p, (p * (r.ref + Math.max(r.rolls, r.ref))) / 2); };
  const groups = new Map<number, Row[]>();
  for (const r of rows) {
    if (r.grp > 0 && r.ref > 0) {
      groups.set(r.grp, [...(groups.get(r.grp) ?? []), r]);
    } else if (group === 0 && r.ref > 0) {
      drop(r, Math.abs(r.chance) / 100);
    } else if (group === 0 && depth < 5) {
      const once = chances(refLoot.get(-r.ref) ?? [], r.grp, depth + 1);
      const p = Math.abs(r.chance) / 100;
      for (const [item, y] of once) hit(item, p * (1 - (1 - y.p) ** r.rolls), p * r.rolls * y.mean);
    }
  }
  for (const [g, list] of groups) {
    if (group !== 0 && g !== group) continue;
    const fixed = list.reduce((sum, r) => sum + Math.abs(r.chance), 0);
    const even = list.filter((r) => r.chance === 0).length;
    for (const r of list) {
      const pct = r.chance === 0 ? Math.max(100 - fixed, 0) / even : Math.abs(r.chance);
      drop(r, pct / 100);
    }
  }
  return out;
}

// Creature ID to its number of spawn points.
const spawned = new Map<number, number>();
for (const s of db.query("SELECT id, id2, id3, id4, id5 FROM creature").all() as Record<string, number>[])
  for (const id of new Set(Object.values(s))) spawned.set(id, (spawned.get(id) ?? 0) + 1);

const round = (pct: number) => (pct < 1 ? Math.max(Math.round(pct * 10) / 10, 0.1) : Math.round(pct));
const drops: string[] = [];
const sources = new Map<number, { name: string; pct: number; mean: number; spawns: number }[]>();
for (const [id, c] of [...latest<{ entry: number; name: string; loot_id: number }>("name, loot_id", "creature_template")].sort((a, b) => a[0] - b[0])) {
  const rows = creatureLoot.get(c.loot_id);
  if (c.loot_id === 0 || rows === undefined) continue;
  const questOnly = new Set(rows.filter((r) => r.chance < 0).map((r) => r.item));
  const kept = [...chances(rows, 0)]
    .map(([item, y]) => ({ item, pct: y.p * 100, mean: y.mean * 100 }))
    .filter((d) => d.pct > 0 && (questOnly.has(d.item) || d.pct >= MIN_WORLD))
    .map((d) => ({ item: d.item, pct: round(d.pct), mean: round(d.mean) }));
  if (kept.length === 0) continue;
  drops.push(`[${id}]: "${kept.map((d) => d.item + ":" + d.pct).join(" ")}"`);
  for (const d of kept) sources.set(d.item, [...(sources.get(d.item) ?? []), { name: c.name, pct: d.pct, mean: d.mean, spawns: spawned.get(id) ?? 0 }]);
}

/** "~80% Defias Thug, Defias Bandit; ~40% Riverpaw Runt +4": the best few mobs, the most common first at equal chances. */
function best(item: number): string | undefined {
  const all = sources.get(item)!;
  const some = all.some((s) => s.spawns > 0) ? all.filter((s) => s.spawns > 0) : all;
  const byName = new Map<string, number>();
  for (const s of some.sort((a, b) => b.pct - a.pct || b.spawns - a.spawns)) if (!byName.has(s.name)) byName.set(s.name, s.pct);
  const ranked = [...byName];
  if (ranked.length > MANY) return undefined;
  const parts = new Map<number, string[]>();
  for (const [name, pct] of ranked.slice(0, TOP)) parts.set(pct, [...(parts.get(pct) ?? []), name]);
  const more = ranked.length > TOP ? ` +${ranked.length - TOP}` : "";
  return [...parts].map(([pct, who]) => `~${pct}% ${who.join(", ")}`).join("; ") + more;
}

// Best chance per item from anything but a kill; sold or crafted counts as certain.
const elsewhere = new Map<number, number>();
const also = (item: number, pct: number) => elsewhere.set(item, Math.max(elsewhere.get(item) ?? 0, pct));
for (const kind of ["gameobject", "skinning", "pickpocketing", "fishing", "item"])
  for (const rows of loot(`${kind}_loot_template`).values()) for (const [item, y] of chances(rows, 0)) also(item, y.p * 100);
for (const table of ["npc_vendor", "npc_vendor_template"])
  for (const r of db.query(`SELECT item FROM ${table}`).all() as { item: number }[]) also(r.item, 100);
const CREATE_ITEM = 24;
for (const i of [1, 2, 3])
  for (const r of db.query(`SELECT effectItemType${i} item FROM spell_template WHERE effect${i} = ${CREATE_ITEM}`).all() as { item: number }[]) also(r.item, 100);

/** "item:count:average per 100 kills" at the best mob worth farming, for items that really come from kills. */
function effort(id: number): string {
  const parts: string[] = [];
  for (const { item, count } of turnIns.get(id)!) {
    const all = sources.get(item);
    if (all === undefined || (elsewhere.get(item) ?? 0) >= Math.max(...all.map((s) => s.pct))) continue;
    const tiers = [Math.min(count, FARMABLE), 1, 0].map((n) => all.filter((s) => s.spawns >= n));
    parts.push(`${item}:${count}:${Math.max(...tiers.find((t) => t.length > 0)!.map((s) => s.mean))}`);
  }
  return parts.join(" ");
}
const efforts = [...questItems.keys()].sort((a, b) => a - b).map((id) => [id, effort(id)] as const).filter(([, e]) => e !== "");

const quests: string[] = [];
for (const [id, items] of [...questItems].sort((a, b) => a[0] - b[0])) {
  const found = items.filter((i) => sources.has(i));
  if (found.length > 0) quests.push(`[${id}]: "${found.join(" ")}"`);
}
const from = [...sources.keys()].sort((a, b) => a - b).flatMap((i) => {
  const text = best(i);
  return text === undefined ? [] : [`[${i}]: ${JSON.stringify(text)}`];
});

writeFileSync(
  new URL("../src/drops-data.ts", import.meta.url).pathname,
  `// Generated by tools/drops.ts from a VMaNGOS world database (patch 1.12); regenerate rather than edit.
// DROPS: creature ID to "item:percent" pairs for the quest items it drops.
export const DROPS: Record<number, string> = { ${drops.join(", ")} };
// QUEST_ITEMS: quest ID to the items it needs that creatures drop.
export const QUEST_ITEMS: Record<number, string> = { ${quests.join(", ")} };
// EFFORT: quest ID to "item:count:average per 100 kills" for what it hands in that only kills are good for.
export const EFFORT: Record<number, string> = { ${efforts.map(([id, e]) => `[${id}]: "${e}"`).join(", ")} };
// SOURCES: item ID to the creatures most likely to drop it; world drops are left out.
export const SOURCES: Record<number, string | undefined> = {\n  ${from.join(",\n  ")},\n};
`,
);
console.log(`${drops.length} creatures, ${quests.length} quests, ${from.length} items, ${efforts.length} efforts`);
