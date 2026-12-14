import { SECTIONS, type Pick } from "./curated";
import { everything, info, same } from "./cvars";

export const CHANGED = "Changed";
export const ALL = "All settings";
export const TABS = [...SECTIONS.map(([name]) => name), CHANGED, ALL];

export interface Entry {
  cvar: string;
  label: string;
  help: string;
  pick?: Pick;
}

/** The settings listed under a tab. A search looks through every setting, whatever the tab. */
export function entries(tab: string, search: string): Entry[] {
  const help: Record<string, string | undefined> = {};
  for (const c of everything()) help[c.name] = c.help;
  const picks: Record<string, Pick | undefined> = {};
  for (const [, list] of SECTIONS) for (const p of list) picks[p.cvar] = p;
  const entry = (cvar: string): Entry => ({ cvar, label: picks[cvar]?.label ?? cvar, help: help[cvar] ?? "", pick: picks[cvar] });

  const needle = search.toLowerCase();
  if (needle === "") {
    for (const [name, list] of SECTIONS) {
      if (name === tab) return list.filter((p) => info(p.cvar) !== undefined).map((p) => entry(p.cvar));
    }
  }
  const found: Entry[] = [];
  for (const c of everything()) {
    const e = entry(c.name);
    const words = (e.cvar + " " + e.label + " " + e.help).toLowerCase();
    if (needle !== "" && words.indexOf(needle) < 0) continue;
    if (needle === "" && tab === CHANGED) {
      const now = info(c.name);
      if (now === undefined || same(now.value, now.fallback)) continue;
    }
    found.push(e);
  }
  return found;
}
