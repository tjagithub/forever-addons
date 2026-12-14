import { readable } from "@forever/kit/secret";

export interface Setting {
  value: string;
  fallback: string;
  secure: boolean;
  readOnly: boolean;
}

export function info(name: string): Setting | undefined {
  const [value, fallback, , , , secure, readOnly] = C_CVar.GetCVarInfo(name);
  const current = readable(value, "") as string | undefined;
  if (current === undefined) return undefined;
  return { value: current, fallback: fallback ?? "", secure: secure === true, readOnly: readOnly === true };
}

/** "1.000000" and "1" are the same setting. */
export function same(a: string, b: string): boolean {
  const x = tonumber(a), y = tonumber(b);
  return x !== undefined && y !== undefined ? math.abs(x - y) < 0.0001 : a === b;
}

/** Changes a setting, or says why it cannot. */
export function change(name: string, value: string): string | undefined {
  const now = info(name);
  if (now === undefined) return name + " does not exist on this client.";
  if (now.readOnly) return name + " is read only.";
  if (now.secure && InCombatLockdown()) return name + " cannot be changed in combat.";
  if (!C_CVar.SetCVar(name, value)) return "The game refused to change " + name + ".";
  return undefined;
}

export function step(value: string, by: number, min: number, max: number): string {
  const next = math.min(max, math.max(min, (tonumber(value) ?? min) + by));
  return `${math.floor(next * 100 + 0.5) / 100}`;
}

export interface Command {
  name: string;
  help: string;
}

let all: Command[] | undefined;

/** Every setting the client knows, by name. */
export function everything(): Command[] {
  if (all !== undefined) return all;
  const found: Command[] = [];
  for (const c of ConsoleGetAllCommands()) {
    if (c.commandType === Enum.ConsoleCommandType.Cvar) found.push({ name: c.command, help: c.help ?? "" });
  }
  found.sort((a, b) => (a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1));
  all = found;
  return found;
}
