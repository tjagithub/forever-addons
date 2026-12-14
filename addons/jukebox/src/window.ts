import { minimapButton } from "@forever/kit/minimap";
import { readable } from "@forever/kit/secret";
import { store } from "@forever/kit/store";
import { button, panel, text, texture } from "@forever/kit/ui";
import { ALL, collections, filter } from "./library";
import { Mini } from "./mini";
import { Player, type Track } from "./player";
import { TRACKS } from "./tracks-data";

const LIST_W = 140, ROW_H = 18;
const STAR = "Interface\\Common\\ReputationStar";

const db = store("JukeboxDB", {
  shuffle: false,
  repeat: false,
  collection: ALL,
  favourites: {} as Record<number, boolean | undefined>,
  window: { point: "CENTER", x: 0, y: 0, width: 560, height: 420 },
  mini: { point: "TOP", x: 0, y: -120 },
  minimap: { angle: 200, hide: false },
});
const win = panel("JukeboxFrame", "Jukebox", 460, 260);
const root = win.root;
db.ready((d) => win.bind(d.window));

let wasPlaying = false;
export const player = new Player(() => db.data, () => changed());
let shown: Track[] = [];

const search = CreateFrame("EditBox", undefined, root, "InputBoxTemplate");
search.SetPoint("TOPLEFT", LIST_W + 20, -30);
search.SetPoint("TOPRIGHT", -34, -30);
search.SetHeight(20);
search.SetAutoFocus(false);
search.SetScript("OnEscapePressed", () => search.ClearFocus());
search.SetScript("OnEnterPressed", () => search.ClearFocus());
search.SetScript("OnTextChanged", () => refresh());

const [scroll, list] = win.scroll();
scroll.SetPoint("TOPLEFT", LIST_W + 12, -56);
scroll.SetPoint("BOTTOMRIGHT", -32, 64);
scroll.HookScript("OnVerticalScroll", () => draw());
scroll.HookScript("OnSizeChanged", () => draw());

interface Row {
  button: Button;
  label: FontString;
  length: FontString;
  star: Texture;
  mark: Texture;
}
const rows: Row[] = [];

// Only the rows on screen exist; they move down the list as it scrolls.
function row(i: number): Row {
  let r = rows[i];
  if (r !== undefined) return r;
  const b = button(undefined, list).done();
  b.SetHeight(ROW_H);
  b.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
  const mark = texture(b, "BACKGROUND").fill().color(1, 0.82, 0, 0.18).done();
  const fav = button(undefined, b).size(16, 16).point("LEFT", 0, 0).done();
  const star = texture(fav, "ARTWORK").fill().file(STAR).coords(0, 0.5, 0, 0.5).done();
  const label = text(b, "OVERLAY", "GameFontHighlightSmall").point("LEFT", 20, 0).point("RIGHT", -40, 0).justify("LEFT").done();
  label.SetHeight(ROW_H);
  const length = text(b, "OVERLAY", "GameFontDisableSmall").point("RIGHT", -4, 0).done();
  r = rows[i] = { button: b, label, length, star, mark };
  fav.SetScript("OnClick", () => {
    const t = shown[first() + i];
    if (t === undefined) return;
    db.data.favourites[t.id] = db.data.favourites[t.id] ? undefined : true;
    refresh();
  });
  b.SetScript("OnClick", () => player.play(shown, first() + i));
  return r;
}

const first = () => math.floor(((readable(scroll.GetVerticalScroll(), 0) as number | undefined) ?? 0) / ROW_H);
const clock = (s: number) => string.format("%d:%02d", math.floor(s / 60), math.floor(s % 60));

function draw(): void {
  if (!root.IsShown()) return;
  const from = first();
  const fits = math.ceil(((readable(scroll.GetHeight(), 300) as number | undefined) ?? 300) / ROW_H) + 1;
  const count = math.max(fits, rows.length);
  for (let i = 0; i < count; i++) {
    const t = i < fits ? shown[from + i] : undefined;
    if (t === undefined) {
      rows[i]?.button.Hide();
      continue;
    }
    const r = row(i);
    r.button.ClearAllPoints();
    r.button.SetPoint("TOPLEFT", 0, -(from + i) * ROW_H);
    r.button.SetPoint("RIGHT", list, "RIGHT", 0, 0);
    r.label.SetText(t.title);
    r.length.SetText(clock(t.seconds));
    r.star.SetAlpha(db.data.favourites[t.id] ? 1 : 0.2);
    r.mark.SetShown(player.current?.id === t.id);
    r.button.Show();
  }
  const now = player.current;
  playing.SetText(now === undefined ? "Nothing playing" : now.title);
  playButton.SetText(now === undefined ? "Play" : "Stop");
  mode(shuffleButton, "Shuffle", db.data.shuffle);
  mode(repeatButton, "Repeat", db.data.repeat);
}

const tabs: [string, FontString][] = [];
function refresh(): void {
  shown = filter(TRACKS, db.data.collection, (search.GetText() as string | undefined) ?? "", db.data.favourites);
  list.SetHeight(math.max(1, shown.length * ROW_H));
  for (const [name, label] of tabs) label.SetTextColor(1, name === db.data.collection ? 0.82 : 1, name === db.data.collection ? 0 : 1);
  draw();
}

const names = collections(TRACKS);
for (let i = 0; i < names.length; i++) {
  const name = names[i];
  const tab = button(undefined, root).size(LIST_W - 10, ROW_H + 4).point("TOPLEFT", 12, -32 - i * (ROW_H + 4)).done();
  tab.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
  tabs.push([name, text(tab, "OVERLAY", "GameFontHighlightSmall").point("LEFT", 2, 0).set(name).done()]);
  tab.SetScript("OnClick", () => {
    db.data.collection = name;
    scroll.SetVerticalScroll(0);
    refresh();
  });
}

const playing = text(root, "OVERLAY", "GameFontNormal").point("BOTTOMLEFT", 14, 42).point("BOTTOMRIGHT", -14, 42).justify("LEFT").done();
const time = text(root, "OVERLAY", "GameFontHighlightSmall").point("BOTTOMRIGHT", -26, 18).done();
function control(label: string, x: number, width: number, fn: (this: void) => void): Button {
  const b = button(undefined, root, "UIPanelButtonTemplate").size(width, 22).point("BOTTOMLEFT", x, 12).done();
  b.SetText(label);
  b.SetScript("OnClick", fn);
  return b;
}
control("<<", 12, 36, () => player.previous());
const playButton = control("Play", 50, 70, () => toggleMusic());
control(">>", 122, 36, () => player.next());
const shuffleButton = control("Shuffle", 166, 90, () => flip("shuffle"));
const repeatButton = control("Repeat", 258, 90, () => flip("repeat"));
const mode = (b: Button, label: string, on: boolean) => b.SetText(label + (on ? ": on" : ": off"));
function flip(key: "shuffle" | "repeat"): void {
  db.data[key] = !db.data[key];
  draw();
}

function elapsed(this: void): string {
  const now = player.current;
  return now === undefined ? "" : clock(math.min(GetTime() - player.started, now.seconds)) + " / " + clock(now.seconds);
}
root.SetScript("OnUpdate", () => time.SetText(elapsed()));

export const mini = new Mini(
  { previous: () => player.previous(), toggle: () => toggleMusic(), next: () => player.next(), open: () => toggle() },
  elapsed,
);
db.ready((d) => mini.bind(d.mini));
// Closing the window mid-track leaves the strip; hiding the whole interface does not count as closing.
root.HookScript("OnShow", () => mini.root.Hide());
root.HookScript("OnHide", () => {
  if (player.current !== undefined && !root.IsShown()) mini.root.Show();
});

function changed(): void {
  const playingNow = player.current !== undefined;
  if (playingNow && !wasPlaying && !root.IsShown()) mini.root.Show();
  wasPlaying = playingNow;
  mini.draw(player.current?.title);
  draw();
}

/** Stops the music, or starts the list on show. */
export function toggleMusic(): void {
  if (player.current !== undefined) return player.stop();
  if (!C_CVar.GetCVarBool("Sound_EnableMusic")) print("|cffffd100Jukebox|r: music is switched off in the game's sound settings.");
  if (shown.length === 0) refresh();
  player.play(shown, db.data.shuffle && shown.length > 0 ? math.random(0, shown.length - 1) : 0);
}

export function toggle(): void {
  if (root.IsShown()) return root.Hide();
  root.Show();
  refresh();
}

let icon: Button | undefined;
db.ready((d) => {
  icon = minimapButton({
    name: "JukeboxMinimapButton",
    icon: "Interface\\Icons\\INV_Misc_Drum_01",
    title: "Jukebox",
    lines: () => [player.current?.title ?? "Nothing playing", "Click to open. Right-click to play or stop."],
    click: (btn) => (btn === "RightButton" ? toggleMusic() : toggle()),
    state: d.minimap,
  });
});

/** Shows or hides the minimap button, and remembers the choice. */
export function toggleMinimap(): boolean {
  db.data.minimap.hide = !db.data.minimap.hide;
  icon?.SetShown(!db.data.minimap.hide);
  return !db.data.minimap.hide;
}
