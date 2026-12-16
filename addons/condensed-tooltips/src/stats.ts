// Writes what a primary stat is worth after its tooltip line, using the functions the character sheet uses.
import { readable } from "@forever/kit/secret";

const STR = 1, AGI = 2, STA = 3, INT = 4;
const SAMPLE = 100, ARMOR_PER_AGILITY = 2;

/** What one point gives, and what to call it. */
type Rate = [each: number, label: string, decimals: number];

const RANGED = new LuaSet<string>();
RANGED.add("HUNTER");
RANGED.add("ROGUE");
RANGED.add("WARRIOR");

// Stats can be secret in combat, so the last readable rates are kept.
const known: Partial<Record<number, Rate[]>> = {};

const plain = <T>(value: unknown) => readable(value as T, undefined) as T | undefined;
const num = (value: unknown) => plain<number>(value);

function per(of: (this: void, stat: number, value: number) => unknown, stat: number, at: number): number | undefined {
  const low = num(of(stat, at)), high = num(of(stat, at + SAMPLE));
  return low === undefined || high === undefined ? undefined : (high - low) / SAMPLE;
}

function measure(stat: number): Rate[] | undefined {
  const [, effective] = UnitStat("player", stat);
  const at = num(effective);
  if (at === undefined) return undefined;
  const [, token] = UnitClass("player");
  const cls = plain<string>(token) ?? "";
  const rates: Rate[] = [];
  const add = (each: number | undefined, label: string, decimals = 0) => {
    if (each !== undefined && each > 0) rates.push([each, label, decimals]);
  };
  if (stat === STR) add(per(GetAttackPowerForStat, stat, at), "AP");
  else if (stat === AGI) {
    const crit = per(GetCritChanceFromStat, stat, at);
    add(crit === undefined ? undefined : crit * 100, "% crit", 2);
    add(per(GetAttackPowerForStat, stat, at), "AP");
    if (RANGED.has(cls)) add(per(GetRangedAttackPowerForStat, stat, at), "ranged AP");
    // The character sheet hard-codes one Cat Form attack power per Agility.
    if (cls === "DRUID") add(1, "cat AP");
    const dodge = num(GetDodgeChanceFromAttribute());
    if (dodge !== undefined && at > 0) add((dodge * 100) / at, "% dodge", 2);
    add(ARMOR_PER_AGILITY, "armor");
  } else if (stat === STA) add(UnitHPPerStamina("player") * GetUnitMaxHealthModifier("player"), "health");
  else if (cls !== "WARRIOR" && cls !== "ROGUE") {
    add((_G as unknown as { MANA_PER_INTELLECT?: number }).MANA_PER_INTELLECT ?? 15, "mana");
    const crit = per(GetSpellCritChanceFromStat, stat, at);
    add(crit === undefined ? undefined : crit * 100, "% spell crit", 2);
  }
  return rates;
}

function statOf(name: string): number | undefined {
  for (const stat of [STR, AGI, STA, INT]) if (_G[`SPELL_STAT${stat}_NAME`] === name) return stat;
  return undefined;
}

/** "+10 Agility" with its worth appended, or undefined for any other line. */
export function annotate(line: string): string | undefined {
  const [amount, name] = string.match(line, "^([%+%-]%d+) (.+)$");
  const stat = name === undefined ? undefined : statOf(name);
  if (amount === undefined || stat === undefined) return undefined;
  const rates = measure(stat) ?? known[stat];
  if (!rates || rates.length === 0) return undefined;
  known[stat] = rates;
  const parts: string[] = [];
  for (const [each, label, decimals] of rates) {
    const value = string.format(`%.${decimals}f`, each * tonumber(amount)!);
    parts.push(value + (string.sub(label, 1, 1) === "%" ? "" : " ") + label);
  }
  return line + " |cff9d9d9d(" + table.concat(parts, ", ") + ")|r";
}
