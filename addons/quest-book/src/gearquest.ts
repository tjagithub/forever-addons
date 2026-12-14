// Scores gear with GearQuest Forever's stat weights for the current spec, asked of the installed addon.
type Weights = Record<string, number | undefined>;

interface GearQuest {
  Spec: { GetEffectiveSpec(): string | undefined };
  Custom: {
    Get(cls: string, spec: string): object | undefined;
    Weights(cls: string, record: object, level: number): LuaMultiReturn<[Weights, number?, number?]>;
  };
}

// The game's name for a stat, the weights it counts towards, and the rating points to one of them.
const STATS: [string, string[], number?][] = [
  ["STRENGTH", ["str"]], ["AGILITY", ["agi"]], ["STAMINA", ["sta"]], ["INTELLECT", ["int"]], ["SPIRIT", ["spi"]],
  ["ATTACK_POWER", ["ap"]], ["RANGED_ATTACK_POWER", ["ap"]], ["FERAL_ATTACK_POWER", ["feralAp"]], ["MELEE_ATTACK_POWER", ["feralAp"]],
  ["SPELL_POWER", ["sp", "heal"]], ["SPELL_DAMAGE_DONE", ["sp"]], ["SPELL_HEALING_DONE", ["heal"]],
  ["ARCANE_DAMAGE_DONE", ["spArcane"]], ["FIRE_DAMAGE_DONE", ["spFire"]], ["FROST_DAMAGE_DONE", ["spFrost"]],
  ["HOLY_DAMAGE_DONE", ["spHoly"]], ["NATURE_DAMAGE_DONE", ["spNature"]], ["SHADOW_DAMAGE_DONE", ["spShadow"]],
  ["DEFENSE_SKILL_RATING", ["defense"]], ["BLOCK_VALUE", ["blockValue"]], ["MANA_REGENERATION", ["mp5"]],
  ["POWER_REGEN0", ["mp5"]], ["HEALTH_REGEN", ["hp5"]], ["CRIT_RATING", ["crit"], 14], ["HIT_RATING", ["hit"], 10],
  ["HASTE_RATING", ["haste"], 10], ["EXPERTISE_RATING", ["expertise"], 10], ["DODGE_RATING", ["dodge"], 12],
  ["PARRY_RATING", ["parry"], 15], ["BLOCK_RATING", ["blockRating"], 5],
];

export type Score = (this: void, link: string, equipLoc: string) => number;

function ask(this: void): Score | undefined {
  const gq = (_G as unknown as { GearQuest?: GearQuest }).GearQuest;
  const spec = gq?.Spec.GetEffectiveSpec();
  if (gq === undefined || spec === undefined) return undefined;
  const [, cls] = UnitClass("player");
  const record = gq.Custom.Get(cls as string, spec) ?? { base: spec };
  const [weights, dps, ranged] = gq.Custom.Weights(cls as string, record, UnitLevel("player"));
  if (next(weights)[0] === undefined) return undefined;
  return (link, equipLoc) => {
    const stats = (C_Item.GetItemStats(link) ?? {}) as unknown as Record<string, number | undefined>;
    let total = (stats["RESISTANCE0_NAME"] ?? 0) * (weights["armor"] ?? 0);
    const shot = equipLoc === "INVTYPE_RANGED" || equipLoc === "INVTYPE_RANGEDRIGHT" || equipLoc === "INVTYPE_THROWN";
    total += (stats["ITEM_MOD_DAMAGE_PER_SECOND_SHORT"] ?? 0) * ((shot ? ranged : dps) ?? 0);
    for (const [name, keys, per] of STATS) {
      const amount = stats["ITEM_MOD_" + name + "_SHORT"];
      if (amount !== undefined) for (const key of keys) total += (amount / (per ?? 1)) * (weights[key] ?? 0);
    }
    return total;
  };
}

/** Undefined without GearQuest, or if its insides have changed. */
export function statScore(): Score | undefined {
  const [ok, score] = pcall(ask);
  return ok ? (score as Score | undefined) : undefined;
}
