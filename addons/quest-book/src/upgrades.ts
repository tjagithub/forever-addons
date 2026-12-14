import { events } from "@forever/kit/events";
import { readable } from "@forever/kit/secret";
import { button, panel, text, texture } from "@forever/kit/ui";
import { type Quest, status } from "./graph";
import { judge, type Verdict } from "./judge";
import { type Lib, library, newIndex, step } from "./questie";
import { Loader, type Reward } from "./rewards";
import { pinNpc, zoneName } from "./zones";
import { db } from "./db";

const ROW_H = 34, LIMIT = 100, PER_FRAME = 300, AHEAD = 5, BEHIND = 10;

const win = panel("QuestBookUpgradesFrame", "Gear Upgrades", 420, 260);
const root = win.root;
root.SetFrameStrata("HIGH");
const [scroll, list] = win.scroll();
scroll.SetPoint("TOPLEFT", 10, -54);
scroll.SetPoint("BOTTOMRIGHT", -30, 30);
const picker = button(undefined, root, "UIPanelButtonTemplate").size(240, 22).point("TOPLEFT", 10, -28).done();
let after = "";
picker.SetScript("OnClick", () => {
  db.data.judge = after;
  dirty = true;
});
const note = text(root, "OVERLAY", "GameFontDisableSmall").point("BOTTOMLEFT", 14, 12).point("BOTTOMRIGHT", -20, 12).justify("LEFT").done();

const index = newIndex();
const loader = new Loader();
let indexed = false;
let dirty = false;

const done = (id: number) => C_QuestLog.IsQuestFlaggedCompleted(id);
const progress = { done, onQuest: (id: number) => C_QuestLog.IsOnQuest(id), complete: (id: number) => C_QuestLog.IsComplete(id) === true, level: 1 };

/** Quests still to be done that are near the character's level. */
function candidates(level: number): number[] {
  return index.ids.filter((id) => {
    const q = index.quests[id]!;
    return q.minLevel <= level + AHEAD && (q.level <= 0 || (q.level >= level - BEHIND && q.level <= level + BEHIND)) && !done(id);
  });
}

/** The unfinished quests that come before this one, first in line first. */
function before(q: Quest): number[] {
  const chain: number[] = [];
  const seen: Record<number, boolean> = { [q.id]: true };
  let at: Quest | undefined = q;
  while (at !== undefined) {
    const next: number | undefined = [...at.all, ...at.any].find((id) => index.quests[id] !== undefined && !seen[id] && !done(id));
    // Finishing any one of the alternatives is enough.
    if (next === undefined || (at.all.indexOf(next) < 0 && at.any.some((id) => done(id)))) break;
    seen[next] = true;
    chain.unshift(next);
    at = index.quests[next];
  }
  return chain;
}

export interface Find extends Verdict {
  quest: number;
  reward: Reward;
}

let tally = { near: 0, read: 0, rewards: 0, unloaded: 0 };

/** The best upgrades among the rewards read so far, biggest first. */
export function finds(by = judge(db.data.judge)[0]): Find[] {
  const found: Find[] = [];
  const near = candidates(UnitLevel("player"));
  tally = { near: near.length, read: 0, rewards: 0, unloaded: 0 };
  for (const id of near) {
    if (loader.rewards[id] !== undefined) tally.read++;
    for (const reward of loader.rewards[id] ?? []) {
      tally.rewards++;
      if (!C_Item.IsItemDataCachedByID(reward.item)) {
        C_Item.RequestLoadItemDataByID(reward.item);
        tally.unloaded++;
        continue;
      }
      const verdict = by.rate(reward.item);
      if (verdict !== undefined && C_PlayerInfo.CanUseItem(reward.item)) found.push({ ...verdict, quest: id, reward });
    }
  }
  found.sort((a, b) => (a.gain !== b.gain ? b.gain - a.gain : a.quest - b.quest));
  return found;
}

interface Row {
  button: Button;
  icon: Texture;
  name: FontString;
  from: FontString;
  find?: Find;
}
const rows: Row[] = [];

function row(lib: Lib, i: number): Row {
  let r = rows[i];
  if (r !== undefined) return r;
  const b = button(undefined, list).size(360, ROW_H).point("TOPLEFT", 0, -i * ROW_H).done();
  b.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
  const icon = texture(b, "ARTWORK").size(28, 28).point("LEFT", 2, 0).done();
  const name = text(b, "OVERLAY", "GameFontHighlightSmall").point("TOPLEFT", 36, -4).done();
  const from = text(b, "OVERLAY", "GameFontDisableSmall").point("TOPLEFT", 36, -19).done();
  const made: Row = (rows[i] = { button: b, icon, name, from });
  b.SetScript("OnEnter", () => {
    if (made.find === undefined) return;
    GameTooltip.SetOwner(b, "ANCHOR_RIGHT");
    GameTooltip.SetHyperlink("item:" + made.find.reward.item);
    GameTooltip.Show();
  });
  b.SetScript("OnLeave", () => GameTooltip.Hide());
  b.SetScript("OnClick", () => {
    if (made.find === undefined) return;
    const q = index.quests[made.find.quest]!;
    const first = before(q)[0] ?? q.id;
    const who = pinNpc(lib, (lib.Quest.startedBy(first)?.[0] as number[] | undefined) ?? []);
    note.SetText(who === undefined ? "No map location known for that quest." : "Waypoint set on " + who + ".");
  });
  return made;
}

function render(found: Find[]): void {
  const lib = library();
  if (lib === undefined) return;
  progress.level = UnitLevel("player");
  const count = math.min(found.length, LIMIT);
  list.SetSize(360, math.max(1, count * ROW_H));
  for (let i = 0; i < math.max(count, rows.length); i++) {
    const find = i < count ? found[i] : undefined;
    if (find === undefined) {
      rows[i]?.button.Hide();
      continue;
    }
    const r = row(lib, i);
    r.find = find;
    const q = index.quests[find.quest]!;
    const [name, link] = C_Item.GetItemInfo(find.reward.item);
    r.icon.SetTexture(C_Item.GetItemInfoInstant(find.reward.item)[4] ?? 134400);
    r.name.SetText(string.format("%s  |cff20ff20%s|r%s", link ?? name ?? "?", find.text, find.reward.choice ? "  (one of a choice)" : ""));
    const ahead = before(q).length;
    const state = status(q, index.quests, progress);
    const when = ahead > 0 ? string.format(", after %d more", ahead) : state === "locked" ? string.format(", from level %d", q.minLevel) : "";
    r.from.SetText(string.format("[%d] %s - %s%s", q.level, lib.Quest.name(q.id) ?? "?", zoneName(q.zone), when));
    r.button.Show();
  }
  const checked = string.format("Checked %d of %d quests, %d rewards.", tally.read, tally.near, tally.rewards);
  note.SetText(checked + (loader.left > 0 ? " Still asking..." : count === 0 ? " No upgrades." : " Click one for a waypoint."));
}

events
  .on("QUEST_DATA_LOAD_RESULT", (id: number) => loader.loaded(id, GetTime()))
  .on("GET_ITEM_INFO_RECEIVED", () => (dirty = true))
  .on("ITEM_DATA_LOAD_RESULT", () => (dirty = true))
  .on("PLAYER_EQUIPMENT_CHANGED", () => (dirty = true))
  .on("QUEST_TURNED_IN", () => (dirty = true))
  .on("PLAYER_TALENT_UPDATE", () => (dirty = true))
  .on("PLAYER_LEVEL_UP", (level: number) => {
    if (indexed) loader.add(candidates(level));
    dirty = true;
  });

let starred: Record<number, boolean> = {};
let stars = "";
let changed: (() => void) | undefined;

/** Whether the quest rewards an upgrade, as far as has been read. */
export const rewardsUpgrade = (quest: number) => starred[quest] === true;

function redraw(): void {
  const [by, other] = judge(db.data.judge);
  after = other;
  picker.SetText("Judged by: " + by.by);
  const found = finds(by);
  starred = {};
  for (const find of found) starred[find.quest] = true;
  if (root.IsShown()) render(found);
  const now = found.map((find) => find.quest).join();
  if (now !== stars) changed?.();
  stars = now;
}

function refresh(): void {
  const [ok, problem] = pcall(redraw);
  if (ok) return;
  note.SetText(tostring(problem));
}

let next = 0;
function update(this: void): void {
  const lib = library();
  if (lib === undefined) return;
  if (!indexed) {
    const [, , race] = UnitRace("player");
    const [, , cls] = UnitClass("player");
    if (!step(lib, index, readable(race, 0) as number, readable(cls, 0) as number, PER_FRAME)) return;
    indexed = true;
    loader.add(candidates(UnitLevel("player")));
    dirty = true;
  }
  const now = GetTime();
  if (now < next) return;
  next = now + 0.25;
  const waiting = loader.left;
  loader.step(now);
  if (dirty || waiting !== loader.left) refresh();
  dirty = false;
}

/** Reads rewards for as long as `parent` is shown. */
function drive(parent: Frame): void {
  CreateFrame("Frame", undefined, parent).SetScript("OnUpdate", update);
}
drive(root);

/** Keeps the upgrades current while `parent` is open, calling `onChange` when the quests with one change. */
export function watchUpgrades(parent: Frame, onChange: () => void): void {
  changed = onChange;
  drive(parent);
}

export function toggleUpgrades(): void {
  if (root.IsShown()) return root.Hide();
  root.Show();
  if (library() === undefined) return note.SetText("This needs the QuestieDB addon, installed and enabled.");
  // Levelling up brings new quests into range.
  if (indexed) loader.add(candidates(UnitLevel("player")));
  note.SetText("Reading quests...");
  dirty = true;
}
