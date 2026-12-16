import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { db, iconMarkup, type Kind, SIZE, tex } from "./config";
import { openOptions, registerOptions } from "./options";
import { annotate } from "./stats";

const SLOT: Partial<Record<string, string>> = {
  INVTYPE_HEAD: "Head", INVTYPE_NECK: "Neck", INVTYPE_SHOULDER: "Shoulder",
  INVTYPE_BODY: "Shirt", INVTYPE_CHEST: "Chest", INVTYPE_ROBE: "Chest",
  INVTYPE_CLOAK: "Chest", INVTYPE_WAIST: "Waist", INVTYPE_LEGS: "Legs",
  INVTYPE_FEET: "Feet", INVTYPE_WRIST: "Wrists", INVTYPE_HAND: "Hands",
  INVTYPE_FINGER: "Finger", INVTYPE_TRINKET: "Trinket", INVTYPE_TABARD: "Tabard",
  INVTYPE_WEAPON: "MainHand", INVTYPE_2HWEAPON: "MainHand",
  INVTYPE_WEAPONMAINHAND: "MainHand", INVTYPE_WEAPONOFFHAND: "SecondaryHand",
  INVTYPE_SHIELD: "SecondaryHand", INVTYPE_HOLDABLE: "SecondaryHand",
  INVTYPE_RANGED: "Ranged", INVTYPE_RANGEDRIGHT: "Ranged", INVTYPE_THROWN: "Ranged",
  INVTYPE_RELIC: "Relic", INVTYPE_BAG: "Bag",
};

// Localized bind line text -> icon kind.
const BIND: Partial<Record<string, Kind>> = {};
const BIND_KEYS: Record<string, Kind> = {
  ITEM_SOULBOUND: "soulbound", ITEM_BIND_ON_PICKUP: "bop",
  ITEM_BIND_ON_EQUIP: "boe", ITEM_BIND_ON_USE: "bou", ITEM_BIND_QUEST: "quest",
};
for (const key in BIND_KEYS) {
  const text: string | undefined = _G[key];
  if (text) BIND[text] = BIND_KEYS[key];
}

const TIPS = new LuaSet<string>();
TIPS.add("GameTooltip");
TIPS.add("ItemRefTooltip");
TIPS.add("ShoppingTooltip1");
TIPS.add("ShoppingTooltip2");

let debug = false;

function dbg(this: void, ...args: unknown[]): void {
  if (debug) print("|cff66ccffCT|r", ...args);
}

function swatch(quality: number | undefined): string | undefined {
  const c = quality === undefined ? undefined : ITEM_QUALITY_COLORS?.get(quality);
  if (!c) return undefined;
  const s = SIZE - 4;
  return string.format("|TInterface\\Buttons\\WHITE8X8:%d:%d:0:0:8:8:0:8:0:8:%d:%d:%d|t", s, s, math.floor(c.r * 255), math.floor(c.g * 255), math.floor(c.b * 255));
}

function isUnique(text: string): boolean {
  if (text === ITEM_UNIQUE) return true;
  return string.find(text, ITEM_UNIQUE, 1, true)[0] === 1 && string.find(text, "%(%d+%)$")[0] !== undefined;
}

interface MoneyFrame extends Frame {
  staticMoney?: number;
}
interface Money {
  amount?: number;
  prefix?: string;
}

// Money frames are anchored to a blank line; find those lines so we can rebuild them.
function collectMoney(tt: GameTooltip, prefix: string): LuaMultiReturn<[LuaSet<object>, Money[]]> {
  const lines = new LuaSet<object>();
  const list: Money[] = [];
  for (const k of $range(1, tt.shownMoneyFrames ?? 0)) {
    const mf: MoneyFrame | undefined = _G[prefix + "MoneyFrame" + k];
    if (mf && mf.IsShown()) {
      const [, anchor] = mf.GetPoint(1);
      const pre: FontString | undefined = _G[prefix + "MoneyFrame" + k + "PrefixText"];
      const text = pre?.GetText();
      if (anchor) lines.add(anchor);
      list.push({ amount: mf.staticMoney, prefix: issecretvalue(text) ? undefined : text });
    }
  }
  return $multi(lines, list);
}

interface Line {
  left: string;
  right?: string;
  lc: LuaMultiReturn<[number, number, number, number]>;
  rc: LuaMultiReturn<[number, number, number, number]>;
  first: boolean;
}

// What TooltipDataProcessor hands a post-call; GetItem() exists only on tooltips with GameTooltipDataMixin.
interface ItemData {
  guid?: string;
  hyperlink?: string;
  id?: number;
}

function itemLink(data: ItemData | undefined): string | number | undefined {
  if (!data) return undefined;
  return (data.guid ? C_Item.GetItemLinkByGUID(data.guid) : undefined) ?? data.hyperlink ?? data.id;
}

function condense(this: void, tt: GameTooltip, data?: ItemData): void {
  if (!db.data.enabled) return;
  const prefix = tt.GetName();
  const link = itemLink(data);
  dbg("called", prefix, "lines", tt.NumLines(), "link", link);
  if (!link || issecretvalue(prefix)) return;
  const [name, , quality, , , , , , equipLoc, , sellPrice, classID] = C_Item.GetItemInfo(link);
  if (!name) return;

  const top = tt.GetLeftLine(1).GetText();
  const first = !issecretvalue(top) && top === CURRENTLY_EQUIPPED ? 2 : 1;
  const qualityDesc: string | undefined = quality === undefined ? undefined : _G["ITEM_QUALITY" + quality + "_DESC"];
  const slotText: string | undefined = equipLoc ? _G[equipLoc] : undefined;
  const [moneyLines, money] = collectMoney(tt, prefix);

  let unique = false, changed = false, slotFound = false;
  let bind: Kind | undefined, slotRight: string | undefined;
  const kept: Line[] = [];
  for (const i of $range(1, tt.NumLines())) {
    let worth: string | undefined;
    const L = tt.GetLeftLine(i), R = tt.GetRightLine(i);
    const lt = L.GetText(), rt = R.IsShown() ? R.GetText() : undefined;
    // A secret line can be neither compared nor copied: leave the tooltip as it is.
    if (issecretvalue(lt) || issecretvalue(rt)) return;
    let drop = false;
    if (i > first && lt) {
      const icon = BIND[lt];
      if (icon) [bind, drop] = [bind ?? icon, true];
      else if (isUnique(lt)) [unique, drop] = [true, true];
      else if (lt === qualityDesc) drop = true;
      else if (!slotFound && lt === slotText) [slotFound, slotRight, drop] = [true, rt, true];
      else if (moneyLines.has(L)) drop = true;
      else if (db.data.stats) worth = annotate(lt);
    }
    dbg(i, drop ? "DROP" : "keep", lt, rt);
    if (drop || worth) changed = true;
    if (!drop) kept.push({ left: worth ?? lt ?? " ", right: rt, lc: L.GetTextColor() as never, rc: R.GetTextColor() as never, first: i === first });
  }

  const icons: string[] = [];
  const u = unique ? iconMarkup("unique") : undefined;
  if (u) icons.push(u);
  const b = bind ? iconMarkup(bind) : undefined;
  if (b) icons.push(b);
  const slot = equipLoc ? SLOT[equipLoc] : undefined;
  if (slotFound && slot) {
    // Armor type is dropped; weapon type (Sword, Bow) is kept as text.
    let s = tex("Interface\\PaperDoll\\UI-PaperDoll-Slot-" + slot);
    if (classID === 2 && slotRight) s = s + "|cffaaaaaa" + slotRight + "|r";
    icons.push(s);
  }
  const sw = swatch(quality);
  if (sw) icons.push(sw);
  dbg("icons", icons.length, "changed", changed);
  if (!changed && icons.length === 0) return;

  tt.ClearLines();
  for (const k of kept) {
    const [lr, lg, lb] = k.lc;
    const left = k.first && icons.length > 0 ? k.left + "  |cff808080[|r " + table.concat(icons, " ") + " |cff808080]|r" : k.left;
    if (k.right) {
      const [rr, rg, rb] = k.rc;
      tt.AddDoubleLine(left, k.right, lr, lg, lb, rr, rg, rb);
    } else tt.AddLine(left, lr, lg, lb, !k.first);
  }
  for (const m of money) {
    const amount = m.amount ?? sellPrice;
    if (amount && amount > 0) SetTooltipMoney(tt, amount, undefined, m.prefix);
  }
  tt.Show();
}

// Hook at login, after other addons, so their added lines are copied too.
events.once("PLAYER_LOGIN", () => {
  TooltipDataProcessor.AddTooltipPostCall(Enum.TooltipDataType.Item, (tt?: GameTooltip, data?: ItemData) => {
    const name = tt?.GetName();
    if (!tt || !name || issecretvalue(name) || !TIPS.has(name)) return;
    const [ok, err] = pcall(condense, tt, data);
    if (!ok) print("|cffff4444CondensedTooltips error:|r", err);
  });
});

const state = (on: boolean) => (on ? "on" : "off");

registerOptions();

slash("CONDENSEDTOOLTIPS", "/ctt")
  .on("config", openOptions)
  .on("debug", () => {
    debug = !debug;
    print("Condensed Tooltips debug: " + state(debug));
  })
  .on("stats", () => {
    db.data.stats = !db.data.stats;
    print("Condensed Tooltips stat worth: " + state(db.data.stats));
  })
  .on("status", () => {
    const [, , , build] = GetBuildInfo();
    print(string.format("Condensed Tooltips: %s, build=%d", state(db.data.enabled), build));
  })
  .fallback(() => {
    db.data.enabled = !db.data.enabled;
    print("Condensed Tooltips: " + state(db.data.enabled));
  });
