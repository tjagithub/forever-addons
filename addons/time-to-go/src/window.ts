import { minimapButton } from "@forever/kit/minimap";
import { readable } from "@forever/kit/secret";
import { bar, button, panel, text, texture } from "@forever/kit/ui";
import type { Place } from "@forever/travel";
import { db } from "./config";
import { follow, pin, point } from "./guide";
import { art, type Box, GRAY, hideNodes, GREEN, KIND, node, type RGB, tip, YELLOW } from "./nodes";
import { clock, completedKey, hopText, pctLabel, planTrip, type Quest, type Trip, where } from "./trip";

const LIST_W = 210, NODE_W = 300, STOP_H = 44, HOP_H = 30, GAP = 16, ROW_H = 18;
const links: Texture[] = [], rows: Button[] = [], labels: FontString[] = [];
const box = (i: number) => node(graph, i);

const win = panel("TimeToGoFrame", "Time to Go", 520, 300);
const root = win.root;
db.ready((d) => win.bind(d));

const [listScroll, list] = win.scroll();
listScroll.SetPoint("TOPLEFT", 10, -30);
listScroll.SetPoint("BOTTOMLEFT", 10, 42);
listScroll.SetWidth(LIST_W - 28);
const [graphScroll, graph] = win.scroll();
graphScroll.SetPoint("TOPLEFT", LIST_W + 8, -30);
graphScroll.SetPoint("BOTTOMRIGHT", -30, 42);
texture(root, "BORDER").anchor("TOPLEFT", graphScroll, "TOPLEFT", -4, 2).with((t) => t.SetPoint("BOTTOMRIGHT", graphScroll, "BOTTOMRIGHT", 2, -2)).color(0, 0, 0, 0.45);

const progress = bar(undefined, root).texture("Interface\\TargetingFrame\\UI-StatusBar").color(...GREEN).done();
progress.SetPoint("BOTTOMLEFT", 12, 14);
progress.SetPoint("BOTTOMRIGHT", -300, 14);
progress.SetHeight(18);
texture(progress, "BACKGROUND").fill().color(0, 0, 0, 0.5);
const progressText = text(progress, "OVERLAY", "GameFontHighlightSmall").point("CENTER").done();

let trip: Trip | undefined;
let message = "";
let key = "";
// Quests handed in since the window opened: green history above the live plan.
let handed: Quest[] = [];
let handedIds: Record<number, boolean> = {};

function render(): void {
  hideNodes();
  for (const l of links) l.Hide();
  for (const r of rows) r.Hide();
  const t = trip;
  const stops = t?.stops ?? [];
  let y = -GAP, n = 0, prev: Button | undefined, quests = handed.length, left = 0, gain = 0;
  const tops: number[] = [];

  const place = (h: number, w: number, rgb: RGB, alpha: number, link: RGB): Box => {
    const b = box(n++);
    b.btn.SetSize(w, h);
    b.btn.ClearAllPoints();
    b.btn.SetPoint("TOP", graph, "TOP", 0, y);
    b.fill.SetColorTexture(rgb[0], rgb[1], rgb[2], alpha);
    b.edge.SetColorTexture(rgb[0] * 1.6, rgb[1] * 1.6, rgb[2] * 1.6, 1);
    b.icon.SetSize(h - 12, h - 12);
    b.sub.SetText("");
    b.btn.Show();
    if (prev !== undefined) {
      const l = links[n - 2] ?? texture(graph, "BACKGROUND").done();
      links[n - 2] = l;
      l.ClearAllPoints();
      l.SetPoint("TOP", prev, "BOTTOM");
      l.SetPoint("BOTTOM", b.btn, "TOP");
      l.SetWidth(3);
      l.SetColorTexture(link[0], link[1], link[2], 1);
      l.Show();
    }
    prev = b.btn;
    y -= h + GAP;
    return b;
  };

  if (handed.length > 0) {
    const h = place(HOP_H, NODE_W - 70, GREEN, 0.85, GREEN);
    art(h.icon, "QuestTurnin", undefined);
    h.title.SetText(string.format("Handed in %d quest%s", handed.length, handed.length === 1 ? "" : "s"));
    h.time.SetText("");
    h.btn.SetScript("OnEnter", () => tip(h.btn, "Handed in", handed.map((q) => q.title)));
    h.btn.SetScript("OnClick", undefined);
  }
  if (t !== undefined) {
    const you = place(STOP_H, NODE_W, KIND.walk, 0.9, GRAY);
    SetPortraitTexture(you.icon, "player");
    you.icon.SetTexCoord(0, 1, 0, 1);
    you.title.SetText("You are here");
    you.sub.SetText(string.format("%d stops, ground speed %.1f yd/s", stops.length, t.speed));
    you.time.SetText("");
    you.btn.SetScript("OnEnter", undefined);
    you.btn.SetScript("OnClick", undefined);
  }
  stops.forEach((s, i) => {
    const state = i === 0 ? YELLOW : GRAY;
    for (const h of s.legs) {
      const b = place(HOP_H, NODE_W - 70, KIND[h.kind], state === GRAY ? 0.55 : 0.9, state);
      const mount = t!.horde ? "Interface\\Icons\\Ability_Mount_Wyvern_01" : "Interface\\Icons\\Ability_Mount_Gryphon_01";
      const file = h.kind === "walk" ? "Interface\\Icons\\Ability_Rogue_Sprint" : h.kind === "port" ? "Interface\\Icons\\Spell_Arcane_TeleportMoonglade" : mount;
      art(b.icon, "flightmasterferry", h.kind === "boat" ? undefined : file);
      b.title.SetText(hopText(t!.g, h));
      b.time.SetText(clock(h.secs));
      const to = t!.g.places[h.to];
      b.btn.SetScript("OnEnter", () => tip(b.btn, hopText(t!.g, h), [where(to), "Click to set a waypoint."]));
      b.btn.SetScript("OnClick", () => pin(to));
    }
    tops[i] = -y - GAP;
    const b = place(STOP_H, NODE_W, state, 0.85, state);
    art(b.icon, "QuestTurnin", undefined);
    b.title.SetText(s.quests[0].title + (s.quests.length > 1 ? string.format(" (+%d)", s.quests.length - 1) : ""));
    b.sub.SetText(string.format("%s   |cffffd100+%s XP|r", where(s.place), pctLabel(s.pct)));
    b.time.SetText(s.secs === math.huge ? "--" : "+" + clock(s.secs));
    b.btn.SetScript("OnEnter", () => tip(b.btn, where(s.place), s.quests.map((q) => q.title)));
    b.btn.SetScript("OnClick", () => pin(s.place));
    quests += s.quests.length;
    gain += s.pct;
    if (s.secs !== math.huge) left += s.secs;
  });
  graph.SetHeight(-y);

  let ry = 0;
  const row = (label: string, rgb: RGB, fn?: () => void) => {
    const r = rows[ry] ?? button(undefined, list).done();
    if (rows[ry] === undefined) {
      labels[ry] = text(r, "OVERLAY", "GameFontHighlightSmall").point("LEFT", 2, 0).justify("LEFT").with((f) => f.SetPoint("RIGHT", -2, 0)).done();
      labels[ry].SetWordWrap(false);
      r.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
    }
    rows[ry] = r;
    r.SetSize(LIST_W - 30, ROW_H);
    r.ClearAllPoints();
    r.SetPoint("TOPLEFT", 0, -ry * ROW_H);
    const fs = labels[ry];
    fs.SetText(label);
    fs.SetTextColor(rgb[0] + 0.3, rgb[1] + 0.3, rgb[2] + 0.3);
    r.SetScript("OnClick", fn);
    r.Show();
    ry++;
  };
  for (const q of handed) row("|TInterface\\RaidFrame\\ReadyCheck-Ready:12|t " + q.title, GREEN);
  stops.forEach((s, i) => {
    const rgb = i === 0 ? YELLOW : GRAY;
    for (const q of s.quests)
      row((s.quests[0] === q ? i + 1 + ". " : "    ") + q.title + " |cff999999" + pctLabel(q.pct) + "|r", rgb, () => {
        graphScroll.SetVerticalScroll(math.min(tops[i], (readable(graphScroll.GetVerticalScrollRange(), 0) ?? 0)));
        pin(s.place);
      });
  });
  if (t !== undefined && t.lost.length > 0) {
    row("No location:", [0.6, 0.1, 0.1]);
    for (const q of t.lost) row("    " + q.title, [0.5, 0.2, 0.2]);
  }
  if (t !== undefined && t.skipped.length > 0) {
    row("Skipped, under " + pctLabel(db.data.minPct) + ":", GRAY);
    for (const q of t.skipped) row("    " + q.title + " " + pctLabel(q.pct), [0.2, 0.2, 0.2]);
  }
  if (t === undefined || stops.length === 0) row(t === undefined ? message : "No completed quests.", GRAY);
  list.SetHeight(math.max(1, ry * ROW_H));

  progress.SetMinMaxValues(0, math.max(1, quests));
  progress.SetValue(handed.length);
  progressText.SetText(quests === 0 ? "" : string.format("%d / %d handed in, +%s XP in about %s", handed.length, quests, pctLabel(gain), clock(left)));
}


/** Waypoint to the first hop on the way to the next stop. */
function replan(): void {
  const t = planTrip(handedIds);
  trip = typeof t === "string" ? undefined : t;
  message = typeof t === "string" ? t : "";
  key = completedKey(handedIds);
  render();
  follow(trip);
}

export function refresh(): void {
  replan();
  graphScroll.SetVerticalScroll(0);
}

win.action("Re-plan", -24, refresh);

// Minimum XP share: quests worth less are listed as skipped, not routed.
text(root, "OVERLAY", "GameFontNormalSmall").point("BOTTOMRIGHT", -268, 18).set("Min %");
const minBox = CreateFrame("EditBox", undefined, root, "InputBoxTemplate");
minBox.SetSize(30, 20);
minBox.SetPoint("BOTTOMRIGHT", -230, 13);
minBox.SetAutoFocus(false);
minBox.SetScript("OnEnterPressed", () => {
  setMinPct(tonumber(minBox.GetText()) ?? 0);
  minBox.ClearFocus();
});
minBox.SetScript("OnEscapePressed", () => minBox.ClearFocus());
minBox.SetScript("OnShow", () => minBox.SetText(tostring(db.data.minPct)));

/** Sets the minimum XP share and re-plans if the window is open. */
export function setMinPct(pct: number): void {
  db.data.minPct = math.max(0, pct);
  minBox.SetText(tostring(db.data.minPct));
  if (trip !== undefined) replan();
}
win.action("Next waypoint", -124, point);

export function toggle(): void {
  if (root.IsShown()) return root.Hide();
  root.Show();
  handed = [];
  handedIds = {};
  refresh();
}

let icon: Button | undefined;
db.ready((d) => {
  icon = minimapButton({
    name: "TimeToGoMinimapButton",
    icon: "Interface\\Icons\\INV_Misc_Map_01",
    title: "Time to Go",
    lines: () => ["Click to plan your hand-ins.", "Drag to move this button."],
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
/** Re-plans shortly after the quest log settles, if the set of completed quests changed. */
export function questLogChanged(): void {
  if (pending || trip === undefined) return;
  pending = true;
  C_Timer.After(0.3, () => {
    pending = false;
    if (trip !== undefined && completedKey(handedIds) !== key) replan();
  });
}

/** Moves a quest to the handed-in history, then re-plans the rest. */
export function turnedIn(id: number): void {
  if (trip === undefined || handedIds[id]) return;
  for (const s of trip?.stops ?? []) for (const q of s.quests) if (q.id === id) handed.push(q);
  handedIds[id] = true;
  questLogChanged();
}

/** After a flight, boat or teleport lands somewhere new, re-plans from there. */
export function moved(): void {
  if (trip !== undefined) C_Timer.After(1, replan);
}

/** Ends the route and clears the waypoint; opening the window starts a new one. */
export function stop(): void {
  trip = undefined;
  follow(undefined);
  root.Hide();
}
