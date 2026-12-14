import { minimapButton } from "@forever/kit/minimap";
import { readable } from "@forever/kit/secret";
import { button, frame, panel, text, texture } from "@forever/kit/ui";
import { Bar, type Counts } from "./bar";
import { bandOf, board } from "./board";
import { panner } from "./drag";
import { db } from "./db";
import { chains, type Quest, status, type Status } from "./graph";
import { Header } from "./header";
import { hubs } from "./hubs";
import { keyOf, merge } from "./merge";
import { needs } from "./needs";
import { MAP_H, MAP_W, Overview } from "./overview";
import { type Lib, library, newIndex, step } from "./questie";
import { bind } from "./skin";
import { type Drawn, type Source, Tree } from "./tree";
import { rewardsUpgrade, toggleUpgrades, watchUpgrades } from "./upgrades";
import { byZone, pinNpc, type Zone, zoneName } from "./zones";

const LIST_W = 200, ROW_H = 18, PER_FRAME = 300, PAN = 60;
const ZOOM_STEP = 1.15, ZOOM_MIN = 0.4, ZOOM_MAX = 1.5;
const LABEL: Record<Status, string> = { done: "Done", ready: "Ready to hand in", active: "In your log", open: "Available", locked: "Locked" };

const win = panel("QuestBookFrame", "Quest Book", 560, 300);
const root = win.root;
db.ready((d) => win.bind(d.window));

const [listScroll, list] = win.scroll();
listScroll.SetPoint("TOPLEFT", 10, -30);
listScroll.SetPoint("BOTTOMLEFT", 10, 34);
listScroll.SetWidth(LIST_W - 28);

const view = CreateFrame("ScrollFrame", undefined, root, "UIPanelScrollFrameTemplate");
view.SetPoint("TOPLEFT", LIST_W + 8, -50);
view.SetPoint("BOTTOMRIGHT", -30, 52);
const canvas = frame(undefined, view).size(10, 10).done();
view.SetScrollChild(canvas);
// Only this inner sheet is scaled, so the scroll child's size and offsets stay in screen units.
const sheet = frame(undefined, canvas).size(10, 10).done();
sheet.SetPoint("TOPLEFT", canvas, "TOPLEFT", 0, 0);
view.EnableMouseWheel(true);

const header = new Header(root);
header.view.SetPoint("TOPLEFT", LIST_W + 8, -30);
header.view.SetPoint("BOTTOMRIGHT", root, "TOPRIGHT", -30, -48);
view.HookScript("OnHorizontalScroll", (_self: ScrollFrame, offset: number) => header.view.SetHorizontalScroll(offset));

// The scroll frame template only brings a vertical bar.
const across = CreateFrame("Slider", undefined, root);
across.SetOrientation("HORIZONTAL");
across.SetPoint("BOTTOMLEFT", LIST_W + 8, 32);
across.SetPoint("BOTTOMRIGHT", -30, 32);
across.SetHeight(16);
texture(across, "BACKGROUND").fill().color(0, 0, 0, 0.5);
across.SetThumbTexture("Interface\\Buttons\\UI-SliderBar-Button-Horizontal");
across.SetMinMaxValues(0, 0);
across.SetValue(0);
across.SetScript("OnValueChanged", (_self: Slider, value: number) => view.SetHorizontalScroll(value));
view.HookScript("OnScrollRangeChanged", (_self: ScrollFrame, range: number) => {
  const max = readable(range, 0) ?? 0;
  across.SetMinMaxValues(0, max);
  across.SetShown(max > 0);
});
const pan = (at: MaybeSecret<number>, max: MaybeSecret<number>, by: number) =>
  math.max(0, math.min((readable(at, 0) as number) + by, readable(max, 0) as number));
view.SetScript("OnMouseWheel", (_self: ScrollFrame, delta: number) => {
  if (IsControlKeyDown()) zoom(delta > 0 ? ZOOM_STEP : 1 / ZOOM_STEP);
  else if (IsShiftKeyDown()) across.SetValue(pan(view.GetHorizontalScroll(), view.GetHorizontalScrollRange(), -delta * PAN));
  else view.SetVerticalScroll(pan(view.GetVerticalScroll(), view.GetVerticalScrollRange(), -delta * PAN));
});
const grab = panner(view, (x) => across.SetValue(x));
grab(view);
const tree = new Tree(sheet, grab);
const overview = new Overview(root, view, (x) => across.SetValue(x));

bind(root, listScroll);

const note = text(root, "OVERLAY", "GameFontHighlightSmall").point("BOTTOMLEFT", 14, 14).done();
const key = (icon: string, label: string) => "|TInterface\\" + icon + ":12|t " + label + "   ";
const HELP = key("GossipFrame\\AvailableQuestIcon", "available") + key("GossipFrame\\IncompleteQuestIcon", "in log") +
  key("GossipFrame\\ActiveQuestIcon", "hand in") + key("RaidFrame\\ReadyCheck-Ready", "done") + "Ctrl+wheel zooms. Click a quest for a waypoint.";

const upgrades = button(undefined, root, "UIPanelButtonTemplate").size(90, 20).point("BOTTOMRIGHT", -30, 8).done();
upgrades.SetText("Upgrades");
upgrades.SetScript("OnClick", () => toggleUpgrades());
watchUpgrades(root, () => changed());
const STAR = "|A:PetJournal-FavoritesIcon:14:14|a";

const index = newIndex();
let zones: Zone[] | undefined;
let chosen: string | undefined;
const rows: Button[] = [], labels: FontString[] = [], bars: Bar[] = [];

const progress = {
  done: (id: number) => C_QuestLog.IsQuestFlaggedCompleted(id),
  onQuest: (id: number) => C_QuestLog.IsOnQuest(id),
  complete: (id: number) => C_QuestLog.IsComplete(id) === true,
  level: 1,
};

function source(lib: Lib, members: Record<number, number[] | undefined>): Source {
  const quests = index.quests;
  const state = (id: number) => status(quests[id]!, quests, progress);
  const title = (id: number) => {
    const name = lib.Quest.name(id) ?? "?";
    const ids = members[id];
    if (ids === undefined) return name;
    const family = keyOf(name);
    return family === name ? string.format("%s (x%d)", name, ids.length) : string.format("%s %d professions", family, ids.length);
  };
  const names = (ids: number[]) => ids.filter((id) => quests[id] !== undefined).map((id) => lib.Quest.name(id) ?? "?");
  const npcs = (q: Quest): number[] => {
    const ends = state(q.id) === "ready" || state(q.id) === "active";
    return ((ends ? lib.Quest.finishedBy(q.id) : lib.Quest.startedBy(q.id))?.[0] as number[] | undefined) ?? [];
  };
  return {
    quests,
    title,
    sub: (id) => {
      const q = quests[id]!;
      const zone = zoneName(q.zone);
      return string.format("[%d] %s%s", q.level, LABEL[state(id)], zone === chosen ? "" : " - " + zone);
    },
    status: state,
    star: (id) => [id, ...(members[id] ?? [])].some((quest) => rewardsUpgrade(quest)),
    hover: (id, owner) => {
      const q = quests[id]!;
      GameTooltip.SetOwner(owner, "ANCHOR_RIGHT");
      GameTooltip.SetText(lib.Quest.name(id) ?? "?", 1, 1, 1, 1);
      GameTooltip.AddLine(string.format("Level %d, from level %d. %s.", q.level, q.minLevel, LABEL[state(id)]), 1, 0.82, 0);
      const npc = npcs(q)[0];
      const who = npc === undefined ? undefined : lib.Npc.name(npc);
      if (who !== undefined) GameTooltip.AddLine((state(id) === "active" || state(id) === "ready" ? "Hand in: " : "From: ") + who, 1, 1, 1);
      for (const other of members[id] ?? [])
        GameTooltip.AddLine(string.format("%s - %s", lib.Quest.name(other) ?? "?", LABEL[state(other)]), 0.7, 0.7, 0.7);
      for (const line of needs(lib, id, (item) => C_Item.GetItemCount(item, true))) GameTooltip.AddLine(line, 0.6, 0.85, 1, true);
      for (const n of names(q.all)) GameTooltip.AddLine("Needs: " + n, 0.8, 0.8, 0.8, true);
      const any = names(q.any);
      if (any.length > 0) GameTooltip.AddLine((any.length > 1 ? "Needs one of: " : "Needs: ") + any.join(", "), 0.8, 0.8, 0.8, true);
      GameTooltip.Show();
    },
    click: (id) => {
      const who = pinNpc(lib, npcs(quests[id]!));
      note.SetText(who === undefined ? "No map location known for that quest." : "Waypoint set on " + who + ".");
    },
  };
}

function row(i: number): Button {
  let r = rows[i];
  if (r === undefined) {
    r = rows[i] = button(undefined, list).size(LIST_W - 30, ROW_H).point("TOPLEFT", 0, -i * ROW_H).done();
    labels[i] = text(r, "OVERLAY", "GameFontHighlightSmall").point("LEFT", 2, 0).size(LIST_W - 34, ROW_H).justify("LEFT").done();
    bars[i] = new Bar(r, LIST_W - 30, ROW_H - 2);
    r.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
  }
  return r;
}

function render(): void {
  const lib = library();
  if (lib === undefined || zones === undefined) return;
  progress.level = UnitLevel("player");
  let zone = zones[0];
  for (let i = 0; i < zones.length; i++) {
    const z = zones[i];
    if (z.name === chosen) zone = z;
    const counts: Counts = { done: 0, ready: 0, active: 0, open: 0, locked: 0 };
    for (const id of z.ids) counts[status(index.quests[id]!, index.quests, progress)]++;
    const r = row(i);
    labels[i].SetText(string.format("%s%s%s|r  %d/%d", z.ids.some((id) => rewardsUpgrade(id)) ? STAR : "", z.name === chosen ? "|cffffd100" : "", z.name, counts.done, z.ids.length));
    const here = z.name === chosen;
    bars[i].draw(counts, here);
    r.SetScript("OnClick", () => {
      chosen = z.name;
      view.SetVerticalScroll(0);
      across.SetValue(0);
      render();
      seek();
    });
    r.Show();
  }
  list.SetHeight(math.max(1, zones.length * ROW_H));
  if (zone === undefined) return;
  const merged = merge(zone.chains, (id) => lib.Quest.name(id) ?? "?", (id) => status(index.quests[id]!, index.quests, progress));
  const src = source(lib, merged.members);
  const laid = board(merged.chains, index.quests, { name: src.title, done: progress.done, hub: hubs(lib) });
  const mine = bandOf(progress.level);
  shown = { drawn: tree.draw(laid, src, mine, render), mine };
  fit();
}

let shown: { drawn: Drawn; mine: number } | undefined;
const num = (v: MaybeSecret<number> | undefined): number => (readable(v as number, 0) as number | undefined) ?? 0;

/** Sizes the tree, its titles and the overview map for the zoom; returns how big the tree now is. */
function fit(): [number, number] {
  if (shown === undefined) return [0, 0];
  const { drawn, mine } = shown;
  const z = db.data.zoom;
  // The room under the overview map stays the same size at any zoom.
  const width = (drawn.width - MAP_W) * z + MAP_W, height = (drawn.height - MAP_H) * z + MAP_H;
  sheet.SetScale(z);
  canvas.SetSize(width, height);
  view.UpdateScrollChildRect();
  header.draw(drawn.columns.map((c) => ({ ...c, x: c.x * z, width: c.width * z })), mine, width);
  overview.draw(drawn.dots.map((d) => ({ ...d, x: d.x * z, y: d.y * z })), width, height);
  yours = (drawn.columns.find((c) => c.band === mine)?.x ?? 0) * z;
  return [width, height];
}

/** Zooms the tree, keeping what is under the cursor where it is; returns the new zoom. */
export function zoom(by: number): number {
  const from = db.data.zoom;
  const to = math.max(ZOOM_MIN, math.min(ZOOM_MAX, from * by));
  if (to === from) return to;
  const [cx, cy] = GetCursorPosition();
  const scale = num(view.GetEffectiveScale()) || 1;
  const u = cx / scale - num(view.GetLeft()), v = num(view.GetTop()) - cy / scale;
  const x = (num(view.GetHorizontalScroll()) + u) * (to / from) - u;
  const y = (num(view.GetVerticalScroll()) + v) * (to / from) - v;
  db.data.zoom = to;
  const [width, height] = fit();
  const right = math.max(0, width - num(view.GetWidth()));
  across.SetMinMaxValues(0, right);
  across.SetValue(math.max(0, math.min(x, right)));
  view.SetVerticalScroll(math.max(0, math.min(y, height - num(view.GetHeight()))));
  return to;
}

let yours = 0;
/** Brings your level range into view, once the new size has reached the scroll bar. */
function seek(): void {
  C_Timer.After(0.05, () => across.SetValue(math.max(0, yours - 4)));
}

function load(): void {
  const lib = library();
  if (lib === undefined) {
    note.SetText("Quest Book needs the QuestieDB addon, installed and enabled.");
    return;
  }
  const [, , race] = UnitRace("player");
  const [, , cls] = UnitClass("player");
  root.SetScript("OnUpdate", () => {
    if (!step(lib, index, readable(race, 0) as number, readable(cls, 0) as number, PER_FRAME)) {
      note.SetText(string.format("Reading quests... %d%%", math.floor((index.at / index.total) * 100)));
      return;
    }
    root.SetScript("OnUpdate", undefined);
    table.sort(index.ids);
    zones = byZone(index.quests, chains(index.quests, index.ids));
    const here = GetRealZoneText();
    chosen = zones.some((z) => z.name === here) ? here : zones[0]?.name;
    note.SetText(HELP);
    render();
    seek();
  });
}

export function toggle(): void {
  if (root.IsShown()) return root.Hide();
  root.Show();
  if (zones === undefined) load();
  else render();
}

let icon: Button | undefined;
db.ready((d) => {
  icon = minimapButton({
    name: "QuestBookMinimapButton",
    icon: "Interface\\Icons\\INV_Misc_Book_09",
    title: "Quest Book",
    lines: () => ["Click to open the quest book.", "Drag to move this button."],
    click: toggle,
    state: d.minimap,
  });
});

/** Shows or hides the minimap button, and remembers the choice. */
export function toggleMinimap(): boolean {
  db.data.minimap.hide = !db.data.minimap.hide;
  icon?.SetShown(!db.data.minimap.hide);
  return !db.data.minimap.hide;
}

let pending = false;
/** Redraws an open book shortly after the quest log settles. */
export function changed(): void {
  if (pending || !root.IsShown() || zones === undefined) return;
  pending = true;
  C_Timer.After(0.5, () => {
    pending = false;
    if (root.IsShown()) render();
  });
}
