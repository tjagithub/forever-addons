// Rates a mob by how long its melee would take to kill you from full health. Spells aren't counted.
import { readable } from "@forever/kit/secret";
import { numbers } from "./packed";
import { THREAT } from "./threat-data";

// Seconds to die: longer than WEAK is weak, shorter than STRONG is strong.
const WEAK = 60, STRONG = 20;

export function rate(seconds: number): string {
  if (seconds >= WEAK) return "|cff40c040Weak|r";
  return seconds < STRONG ? "|cffff4040Strong|r" : "|cffffd100Normal|r";
}

/** Damage per second at a level, read off the two ends the creature spawns at. */
export function dpsAt(creature: number, level: number): number | undefined {
  const packed = THREAT[creature] as string | undefined;
  if (packed === undefined) return undefined;
  const [low, high, a, b] = numbers(packed);
  if (high === low) return a;
  return a + ((b - a) * (math.max(low, math.min(high, level)) - low)) / (high - low);
}

// The last readable values, for when the client keeps them secret.
let health: number | undefined;
let armor = 0;

/** "Normal - kills you in ~35s", for a creature you can attack. */
export function threatLine(creature: number, guid: MaybeSecret<string>): string | undefined {
  const unit = readable(UnitTokenFromGUID(guid) as string, "") as string | undefined;
  if (unit === undefined || unit === "" || !UnitCanAttack("player", unit)) return undefined;
  const level = UnitLevel(unit);
  const dps = dpsAt(creature, level);
  health = (readable(UnitHealthMax("player") as number, health ?? 0) as number | undefined) || health;
  const [, worn] = UnitArmor("player");
  armor = (readable(worn as number, armor) as number | undefined) ?? armor;
  if (dps === undefined || dps <= 0 || health === undefined || level <= 0) return undefined;
  // Classic's armor reduction against an attacker of this level, capped at 75%.
  const blocked = math.min(0.75, armor / (armor + 400 + 85 * level));
  const seconds = health / (dps * (1 - blocked));
  return string.format("%s  |cff999999kills you in ~%ds|r", rate(seconds), math.floor(seconds + 0.5));
}
