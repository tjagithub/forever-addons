import { readable } from "@forever/kit/secret";
import { book, Key, keyOf } from "./spells";

// Debuff timers come from your own casts: Forever hides target auras from addons in combat.
const timers: Record<string, Partial<Record<Key, number>>> = {};
let combo = 0;
let comboUp = -1;
let comboDown = -1;

export function targetKey(): string {
  const guid = UnitGUID("target");
  return guid === undefined ? "" : issecretvalue(guid) ? "target" : guid;
}

export function remaining(key: Key): number {
  const expires = timers[targetKey()]?.[key];
  return expires === undefined ? 0 : math.max(0, expires - GetTime());
}

export const comboPoints = (): number => combo;

export function onComboChanged(): void {
  const now = readable(UnitPower("player", Enum.PowerType.ComboPoints), combo);
  if (now > combo) comboUp = GetTime();
  if (now < combo) comboDown = GetTime();
  combo = now;
}

export function onTargetChanged(): void {
  delete timers["target"];
  for (const [guid, t] of pairs(timers)) {
    let live = false;
    for (const [, expires] of pairs(t)) if (expires > GetTime()) live = true;
    if (!live) delete timers[guid];
  }
}

const near = (t: number, at: number) => math.abs(t - at) < 0.5;

/** A dodged Rake gives no combo point and a dodged Rip spends none, so undo the timer then. */
export function onCast(spellID: number): void {
  const key = keyOf(spellID);
  const spell = key === undefined ? undefined : book[key];
  if (key === undefined || spell === undefined || spell.duration === 0) return;
  const target = targetKey();
  if (target === "") return;
  const at = GetTime();
  const expires = at + spell.duration;
  const t = (timers[target] ??= {});
  t[key] = expires;
  if (key === "ff") return;
  C_Timer.After(0.4, () => {
    const landed = key === "rake" ? near(comboUp, at) || combo >= 5 : near(comboDown, at);
    if (!landed && t[key] === expires) delete t[key];
  });
}
