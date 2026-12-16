// Icons for what a creature can't be hurt or held by, keeping to what your class would try.
import { IMMUNE } from "./threat-data";

// In the order of the bits tools/threat.ts bakes.
const ICONS = [
  "INV_Sword_04", "Spell_Holy_HolyBolt", "Spell_Fire_FireBolt02", "Spell_Nature_Lightning",
  "Spell_Frost_FrostBolt02", "Spell_Shadow_ShadowBolt", "Spell_Nature_StarFall",
  "Ability_Druid_Disembowel", "Ability_Druid_Bash", "Spell_Nature_StrangleVines",
  "Spell_Nature_Sleep", "Spell_Shadow_Possession", "Spell_Nature_Polymorph",
];
const PHYSICAL = 0, HOLY = 1, FIRE = 2, NATURE = 3, FROST = 4, SHADOW = 5, ARCANE = 6;
const BLEED = 7, STUN = 8, ROOT = 9, SLEEP = 10, FEAR = 11, POLYMORPH = 12;

const CLASSES: Record<string, number[] | undefined> = {
  DRUID: [PHYSICAL, NATURE, ARCANE, BLEED, STUN, ROOT, SLEEP],
  HUNTER: [PHYSICAL, FIRE, NATURE, ARCANE, ROOT],
  MAGE: [FIRE, FROST, ARCANE, ROOT, POLYMORPH],
  PALADIN: [PHYSICAL, HOLY, STUN],
  PRIEST: [HOLY, SHADOW, FEAR],
  ROGUE: [PHYSICAL, NATURE, BLEED, STUN],
  SHAMAN: [PHYSICAL, FIRE, NATURE, FROST],
  WARLOCK: [FIRE, SHADOW, FEAR],
  WARRIOR: [PHYSICAL, BLEED, STUN, ROOT, FEAR],
};

/** "Immune" and an icon for each, or undefined when nothing you'd use is blocked. */
export function immuneLine(creature: number): string | undefined {
  const bits = IMMUNE[creature] as number | undefined;
  if (bits === undefined) return undefined;
  const [, cls] = UnitClass("player");
  let out = "";
  for (const bit of CLASSES[cls as string] ?? [])
    if (math.floor(bits / 2 ** bit) % 2 === 1) out += string.format(" |TInterface\\Icons\\%s:14|t", ICONS[bit]);
  return out === "" ? undefined : "Immune" + out;
}
