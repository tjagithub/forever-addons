import { SOURCES } from "./drops-data";
import { grinds, killsText } from "./effort";
import { droppers } from "./questie";
import { counted, total, yours } from "./tally";
import { itemName, needs, questItems, wantedFrom } from "./wanted";

const label = (item: number, name: string | undefined): string =>
  string.format("|T%d:14:14|t %s", C_Item.GetItemIconByID(item) ?? 134400, name ?? "Quest item");

/** Tooltip lines for the items a creature drops that a quest in the log still needs. */
export function dropLines(creature: number): string[] {
  const mine = counted(creature);
  return wantedFrom(creature).map((w) => {
    const chance = w.pct === undefined ? "" : string.format(" ~%s%%", tostring(w.pct));
    return label(w.item, w.name) + chance + yours(mine[w.item]);
  });
}

/** Tooltip lines for a quest: each item it still needs, the creatures most likely to drop it and the kills left. */
export function questLines(quest: number): string[] {
  const lines: string[] = [];
  const farm = grinds(quest);
  for (const item of questItems(quest)) {
    const from = SOURCES[item] ?? droppers(item);
    const grind = farm[item] as (typeof farm)[number] | undefined;
    const mine = yours(total(item));
    if (from === undefined && grind === undefined && mine === "") continue;
    const name = itemName(item);
    if (!needs(quest, name)) continue;
    lines.push(label(item, name) + (from === undefined ? "" : ": " + from));
    if (grind !== undefined || mine !== "") lines.push("   " + (grind === undefined ? "" : " " + killsText(grind)) + mine);
  }
  return lines;
}
