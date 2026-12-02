import { readable } from "@forever/kit/secret";

export const NAMES = {
  rake: "Rake",
  rip: "Rip",
  bite: "Ferocious Bite",
  claw: "Claw",
  shred: "Shred",
  ff: "Faerie Fire (Feral)",
} as const;
export type Key = keyof typeof NAMES;
export interface Spell {
  id: number;
  icon: number | undefined;
  duration: number;
  bind: string;
}

const DEFAULT_DURATION: Partial<Record<Key, number>> = { rake: 9, rip: 12, ff: 40 };
const byName: Record<string, Key> = {};
for (const [key, name] of pairs(NAMES)) byName[name] = key;

/** Learned spells, resolved out of combat: the rank on your bars wins, then the spellbook's. */
export let book: Partial<Record<Key, Spell>> = {};

export function keyOf(spellID: number): Key | undefined {
  const name = C_Spell.GetSpellName(spellID);
  return name === undefined ? undefined : byName[name];
}

// Action slot ranges and their binding commands; cat form pages bar 1 to slots 73-84.
const BARS: [number, number, string][] = [
  [73, 84, "ACTIONBUTTON"],
  [25, 36, "MULTIACTIONBAR3BUTTON"],
  [37, 48, "MULTIACTIONBAR4BUTTON"],
  [49, 60, "MULTIACTIONBAR2BUTTON"],
  [61, 72, "MULTIACTIONBAR1BUTTON"],
  [145, 156, "MULTIACTIONBAR5BUTTON"],
  [157, 168, "MULTIACTIONBAR6BUTTON"],
  [169, 180, "MULTIACTIONBAR7BUTTON"],
  [1, 12, "ACTIONBUTTON"],
];

function shortKey(key: unknown): string {
  if (typeof key !== "string") return "";
  let s = key;
  for (const [from, to] of [["SHIFT%-", "s"], ["CTRL%-", "c"], ["ALT%-", "a"], ["MOUSEWHEELUP", "WU"], ["MOUSEWHEELDOWN", "WD"], ["BUTTON", "M"], ["NUMPAD", "N"]]) {
    [s] = string.gsub(s, from, to);
  }
  return s;
}

function onBars(): Partial<Record<Key, { id: number; bind: string }>> {
  const found: Partial<Record<Key, { id: number; bind: string }>> = {};
  for (const [first, last, command] of BARS) {
    for (let slot = first; slot <= last; slot++) {
      const [kind, id] = [GetActionInfo(slot)] as unknown[];
      if (kind !== "spell" || typeof id !== "number") continue;
      const key = keyOf(id);
      if (key !== undefined && found[key] === undefined) {
        found[key] = { id, bind: shortKey(GetBindingKey(command + (slot - first + 1))) };
      }
    }
  }
  return found;
}

function duration(key: Key, id: number): number {
  const fallback = DEFAULT_DURATION[key] ?? 0;
  const desc = C_Spell.GetSpellDescription(id);
  if (desc === undefined || issecretvalue(desc)) return fallback;
  const [secs] = string.match(desc, "(%d+%.?%d*) sec");
  return tonumber(secs) ?? fallback;
}

export function refreshBook(): void {
  const bars = onBars();
  const next: Partial<Record<Key, Spell>> = {};
  for (const [key, name] of pairs(NAMES)) {
    const id = bars[key]?.id ?? C_Spell.GetSpellInfo(name)?.spellID;
    if (id === undefined || !readable(C_SpellBook.IsSpellKnown(id), false)) continue;
    next[key] = { id, icon: C_Spell.GetSpellTexture(id)[0], duration: duration(key, id), bind: bars[key]?.bind ?? "" };
  }
  book = next;
}
