// Whether a reward beats what is worn, as judged by another addon or by item level.
import { type Item, upgrade, type Worn } from "./gear";
import { type Score, statScore } from "./gearquest";

export interface Verdict { gain: number; text: string }
export interface Judge {
  by: string;
  /** Why the last failed rating failed. */
  error?: string;
  rate(this: void, item: number): Verdict | undefined;
}

interface Scored { itemID: number; invType: string; classID: number; subClassID: number }
interface Placement { delta: number; percent?: number }

// Its private table, which a line added to its Core.lua makes the global UpgradeScoutNS.
interface Scout {
  Roster: {
    Me(this: void): { class: string } | undefined;
    Wields(this: void, who: { class: string; level: number }, classId: number, subclass: number): boolean;
  };
  Score: {
    Current(this: void): LuaMultiReturn<[{ name: string; title: string } | undefined]>;
    Context(this: void, profile: string): object;
    Item(this: void, link: string): Scored | undefined;
    Value(this: void, item: Scored, profile: string, level: number): number;
    OffValue(this: void, item: Scored, profile: string, level: number): number | undefined;
  };
  Compare: {
    Handles(this: void, invType: string): boolean;
    Gains(this: void, item: object, ctx: object, hands: unknown): Placement[];
  };
  Wants: { Hands(this: void, me: object): unknown };
}

function byScout(this: void): Judge | undefined {
  const ns = (_G as unknown as { UpgradeScoutNS?: Scout }).UpgradeScoutNS;
  const me = ns?.Roster.Me();
  if (ns === undefined || me === undefined) return undefined;
  const [profile] = ns.Score.Current();
  if (profile === undefined) return undefined;
  const ctx = ns.Score.Context(profile.name), hands = ns.Wants.Hands(me), level = UnitLevel("player");
  const ask = (id: number): Verdict | undefined => {
    const link = (C_Item.GetItemInfo(id)[1] as string | undefined) ?? "item:" + id;
    const scored = ns.Score.Item(link);
    if (scored === undefined || !ns.Compare.Handles(scored.invType)) return undefined;
    if (!ns.Roster.Wields({ class: me.class, level: math.huge }, scored.classID, scored.subClassID)) return undefined;
    const [unique] = C_Item.GetItemUniquenessByID(id);
    const item = {
      link, itemID: scored.itemID, invType: scored.invType, unique: unique === true,
      value: ns.Score.Value(scored, profile.name, level), offValue: ns.Score.OffValue(scored, profile.name, level),
    };
    let best: Placement | undefined;
    for (const p of ns.Compare.Gains(item, ctx, hands)) if (best === undefined || p.delta > best.delta) best = p;
    if (best === undefined || best.delta <= 0) return undefined;
    const text = best.percent === undefined ? string.format("+%.1f points", best.delta) : string.format("+%.1f%%", best.percent * 100);
    return { gain: best.delta, text };
  };
  const scout: Judge = {
    by: `Upgrade Scout (${profile.title})`,
    rate: (id) => {
      const [ok, verdict] = pcall(ask, id);
      if (ok) return verdict as Verdict | undefined;
      scout.error = tostring(verdict);
      return undefined;
    },
  };
  return scout;
}

function details(id: number, score?: Score): Item | undefined {
  const [, , , equipLoc, , classId, subclass] = C_Item.GetItemInfoInstant(id);
  const [level] = C_Item.GetDetailedItemLevelInfo(id);
  if (equipLoc === undefined || level === undefined) return undefined;
  const worth = score === undefined ? level : score("item:" + id, equipLoc);
  return { id, equipLoc, classId: classId ?? 0, subclass: subclass ?? 0, worth };
}

function wornBy(score?: Score): (this: void, slot: number) => Worn | undefined {
  return (slot) => {
    const link = GetInventoryItemLink("player", slot) as string | undefined;
    if (link === undefined) return undefined;
    const [, , , equipLoc = "", , classId, subclass] = C_Item.GetItemInfoInstant(link);
    const worth = score === undefined ? (C_Item.GetDetailedItemLevelInfo(link)[0] ?? 0) : score(link, equipLoc);
    return { worth, equipLoc, classId: classId ?? 0, subclass: subclass ?? 0 };
  };
}

/** Compares by item level, or by `score` when there is one. */
function bySlot(by: string, score?: Score): Judge {
  const worn = wornBy(score);
  return {
    by,
    rate: (id) => {
      const item = details(id, score);
      const better = item === undefined ? undefined : upgrade(item, worn);
      if (better === undefined) return undefined;
      const percent = () => string.format("+%d%%", math.max(1, math.floor((better.gain / better.was) * 100 + 0.5)));
      const text = better.was <= 0 ? "empty slot" : score === undefined ? string.format("+%d item levels", better.gain) : percent();
      return { gain: better.gain, text };
    },
  };
}

function byGearQuest(this: void): Judge | undefined {
  const score = statScore();
  return score === undefined ? undefined : bySlot("GearQuest", score);
}

const JUDGES: [string, (this: void) => Judge | undefined][] = [
  ["scout", byScout], ["gearquest", byGearQuest], ["level", () => bySlot("item level")],
];

/** The chosen judge, or the first there is; and the choice that would come after it. */
export function judge(choice: string): LuaMultiReturn<[Judge, string]> {
  const there: [string, Judge][] = [];
  for (const [id, make] of JUDGES) {
    const [ok, made] = pcall(make);
    if (ok && made !== undefined) there.push([id, made as Judge]);
  }
  const at = math.max(0, there.findIndex(([id]) => id === choice));
  return $multi(there[at][1], there[(at + 1) % there.length][0]);
}
