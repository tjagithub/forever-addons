import { store } from "@forever/kit/store";

export const SIZE = 14;

export type Kind = "unique" | "soulbound" | "bop" | "boe" | "bou" | "quest";

export const KINDS: [Kind, string][] = [
  ["unique", "Unique"],
  ["soulbound", "Soulbound"],
  ["bop", "Binds when picked up"],
  ["boe", "Binds when equipped"],
  ["bou", "Binds when used"],
  ["quest", "Quest item"],
];

// Defaults. The options panel overrides them per kind; a wrong path shows a green square.
export const ICON: Record<Kind, string> = {
  unique: "Interface\\TargetingFrame\\UI-RaidTargetingIcon_1",
  soulbound: "Interface\\Buttons\\LockButton-Locked-Up",
  // LockButton-Locked-Down draws nothing in Forever; picked-up items end up soulbound anyway.
  bop: "Interface\\Buttons\\LockButton-Locked-Up",
  boe: "Interface\\Buttons\\LockButton-Unlocked-Up",
  bou: "Interface\\Buttons\\LockButton-Unlocked-Down",
  quest: "Interface\\GossipFrame\\AvailableQuestIcon",
};

/** A picked game icon (file ID or path), or false to hide that kind. */
export type Pick = string | number | false;

export const db = store("CondensedTooltipsDB", { enabled: true, stats: true, icons: {} as Partial<Record<Kind, Pick>> });

export const tex = (path: string | number) => string.format("|T%s:%d|t", path, SIZE);

// Game icons have a baked-in border; crop it the way action buttons do.
const cropped = (icon: string | number) => string.format("|T%s:%d:%d:0:0:64:64:5:59:5:59|t", icon, SIZE, SIZE);

/** Chat markup for a kind, or undefined when it is hidden. */
export function iconMarkup(kind: Kind): string | undefined {
  const pick = db.data.icons[kind];
  if (pick === false) return undefined;
  return pick === undefined ? tex(ICON[kind]) : cropped(pick);
}
