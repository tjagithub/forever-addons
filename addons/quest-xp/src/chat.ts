import { active } from "./xp";

/** One XP gain message format as a Lua pattern; which captures it has beyond the XP. */
export interface Form {
  pattern: string;
  named: boolean;
  rested: number;
}

/** One XP gain; rested is the bonus, negative for a penalty. */
export interface Gain {
  xp: number;
  rested: number;
  kill: boolean;
}

/** XP still needed before this gain (undefined at max level), the level's full XP and the rested pool. */
export interface Context {
  left: number | undefined;
  need: number;
  pool: number;
}

// Key, whether it names the mob, and its rested part: 1 bonus, -1 penalty, 0 none.
const BASES: [string, boolean, number][] = [
  ["COMBATLOG_XPGAIN_EXHAUSTION1", true, 1],
  ["COMBATLOG_XPGAIN_EXHAUSTION2", true, 1],
  ["COMBATLOG_XPGAIN_EXHAUSTION4", true, -1],
  ["COMBATLOG_XPGAIN_EXHAUSTION5", true, -1],
  ["COMBATLOG_XPGAIN_FIRSTPERSON", true, 0],
  ["COMBATLOG_XPGAIN_FIRSTPERSON_UNNAMED", false, 0],
  ["COMBATLOG_XPGAIN_QUEST", false, 1],
];
const SUFFIXES = ["_GROUP", "_RAID", ""];

/** "%s dies, you gain %d experience." to "^(.-) dies, you gain (%d+) experience%.$". */
export function toPattern(format: string): string {
  const [escaped] = string.gsub(format, "[%(%)%.%+%-%*%?%[%]%^%$]", "%%%0");
  const [named] = string.gsub(escaped, "%%s", "(.-)");
  const [numbered] = string.gsub(named, "%%d", "(%%d+)");
  return "^" + numbered + "$";
}

/** Every XP gain format the client has, from its global strings, so it reads any locale. */
export function buildForms(get: (this: void, key: string) => string | undefined): Form[] {
  const forms: Form[] = [];
  const seen: Record<string, boolean> = {};
  for (const [key, named, rested] of BASES)
    for (const suffix of SUFFIXES) {
      const format = get(key + suffix);
      if (format === undefined) continue;
      const pattern = toPattern(format);
      if (seen[pattern]) continue;
      seen[pattern] = true;
      forms.push({ pattern, named, rested });
    }
  return forms;
}

/** The XP and its parts from one message, or undefined when no format matches. */
export function parse(text: string, forms: Form[]): Gain | undefined {
  for (const f of forms) {
    const caps: string[] = [...string.match(text, f.pattern)];
    if (caps[0] === undefined) continue;
    let i = f.named ? 1 : 0;
    const xp = tonumber(caps[i]);
    if (xp === undefined) continue;
    const rested = f.rested === 0 ? 0 : f.rested * math.abs(tonumber(caps[i + 1]) ?? 0);
    return { xp, rested, kill: f.named };
  }
  return undefined;
}

/** Kills like this one still needed to level, spending the rested pool as the server does. */
export function killsToDing(g: Gain, left: number, pool: number): number {
  const plain = g.xp - math.max(g.rested, 0);
  if (plain <= 0) return 0;
  let rest = math.max(pool - math.max(g.rested, 0), 0);
  let n = 0;
  while (left > 0 && n < 999) {
    const bonus = math.min(rest, plain);
    rest -= bonus;
    left -= plain + bonus;
    n++;
  }
  return n;
}

const pct = (xp: number, need: number): string => {
  const p = (xp / math.max(need, 1)) * 100;
  return p < 10 ? string.format("%.1f%%", p) : string.format("%d%%", math.floor(p + 0.5));
};

/** "Exp. 100 (4.2%, 3)": XP gained, its share of the level, kills like it still needed to level. */
export function shortText(g: Gain, c: Context): string {
  let out = "Exp. " + BreakUpLargeNumbers(g.xp);
  if (c.left === undefined) return out;
  out += " (" + pct(g.xp, c.need);
  const left = c.left - g.xp;
  if (left <= 0) return out + ", ding!)";
  if (!g.kill) return out + ")";
  return out + string.format(", %d)", killsToDing(g, left, c.pool));
}

// The chat line arrives before the XP update, so UnitXP and the rested pool are still from before this gain.
function context(): Context {
  const left = active() ? UnitXPMax("player") - UnitXP("player") : undefined;
  return { left, need: UnitXPMax("player"), pool: GetXPExhaustion() ?? 0 };
}

/** Replaces the XP gain lines in chat with shortText; unreadable lines are left as they are. */
export function hookXPChat(): void {
  const forms = buildForms((key) => _G[key] as string | undefined);
  // The filter runs once per chat frame; the line ID keeps every frame showing the same text.
  let lastID: unknown;
  let lastText: string | undefined;
  ChatFrameUtil.AddMessageEventFilter("CHAT_MSG_COMBAT_XP_GAIN", function (this: void, _frame: unknown, _event: string, text: string, ...rest: unknown[]) {
    const id = rest[9];
    if (id === undefined || id !== lastID) {
      const gain = parse(text, forms);
      lastID = id;
      lastText = gain === undefined ? undefined : shortText(gain, context());
    }
    if (lastText === undefined) return $multi(false);
    return $multi(false, lastText, ...rest);
  });
}
