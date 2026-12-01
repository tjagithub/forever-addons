import { events } from "../events";

const queue: (() => void)[] = [];

function flush(this: void): void {
  const pending = queue.splice(0, queue.length);
  for (const fn of pending) fn();
}

/** Runs fn now, or once combat lockdown ends (protected frames cannot change in combat). */
export function afterCombat(fn: (this: void) => void): void {
  if (!InCombatLockdown()) return fn();
  if (queue.length === 0) events.once("PLAYER_REGEN_ENABLED", flush);
  queue.push(fn);
}
