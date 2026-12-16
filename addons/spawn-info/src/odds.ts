// Classic's miss and glancing chances against a higher mob, taking weapon skill as capped at 5 x your level.
import { readable } from "@forever/kit/secret";

export type Attack = "melee" | "ranged" | "spell";

// Combat rating indices for hit.
const RATING: Record<Attack, number> = { melee: 6, ranged: 7, spell: 8 };
const CAT = 1, BEAR = 5, DIRE_BEAR = 8;

/** "6% miss, 30% glance" for a mob gap levels above you; undefined below 2, where it barely matters. */
export function odds(gap: number, attack: Attack, hit: number): string | undefined {
  if (gap < 2) return undefined;
  let miss: number;
  if (attack === "spell") miss = gap === 2 ? 6 : 17 + (gap - 3) * 11;
  else miss = gap === 2 ? 6 : 7 + (gap * 5 - 10) * 0.4;
  // Spells always keep a 1% chance to miss.
  miss = math.max(attack === "spell" ? 1 : 0, math.min(100, miss) - hit);
  const out = string.format("%d%% miss", math.floor(miss + 0.5));
  return attack === "melee" ? out + string.format(", %d%% glance", math.min(100, 10 + gap * 10)) : out;
}

function attack(): Attack {
  const [, cls] = UnitClass("player");
  if (cls === "HUNTER") return "ranged";
  if (cls === "DRUID") {
    const form = GetShapeshiftFormID() as number | undefined;
    return form === CAT || form === BEAR || form === DIRE_BEAR ? "melee" : "spell";
  }
  return cls === "MAGE" || cls === "PRIEST" || cls === "WARLOCK" ? "spell" : "melee";
}

// The last readable values, for when the client keeps them secret.
const known: Record<number, number | undefined> = {};

function hitFor(kind: Attack): number {
  const index = RATING[kind];
  const gear = readable((kind === "spell" ? GetSpellHitModifier() : GetHitModifier()) as number, 0) as number | undefined;
  const rating = readable(GetCombatRatingBonus(index) as number, 0) as number | undefined;
  const total = (gear ?? 0) + (rating ?? 0);
  if (total > 0) known[index] = total;
  return total > 0 ? total : (known[index] ?? 0);
}

/** The line under the threat rating, for a creature you can attack that is 2 or more levels above you. */
export function oddsLine(guid: MaybeSecret<string>): string | undefined {
  const unit = readable(UnitTokenFromGUID(guid) as string, "") as string | undefined;
  if (unit === undefined || unit === "" || !UnitCanAttack("player", unit)) return undefined;
  const level = UnitLevel(unit);
  // Bosses report -1.
  if (level <= 0) return undefined;
  const gap = level - UnitLevel("player");
  const kind = attack();
  const text = odds(gap, kind, hitFor(kind));
  return text === undefined ? undefined : string.format("+%d levels: %s", gap, text);
}
