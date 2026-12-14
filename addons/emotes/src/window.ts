import { readable } from "@forever/kit/secret";
import { store } from "@forever/kit/store";
import { button, panel, text } from "@forever/kit/ui";
import { ALL, filter, readEmotes, TABS, type Emote } from "./emotes";

const CELL_W = 112, CELL_H = 22;

const db = store("EmotesDB", {
  tab: ALL,
  favourites: {} as Record<string, boolean | undefined>,
  window: { point: "CENTER", x: 0, y: 0, width: 500, height: 400 },
});
const win = panel("EmotesFrame", "Emotes", 380, 240);
const root = win.root;
db.ready((d) => win.bind(d.window));

let emotes: Emote[] | undefined;
let shown: Emote[] = [];

const search = CreateFrame("EditBox", undefined, root, "InputBoxTemplate");
search.SetPoint("TOPLEFT", 20, -54);
search.SetPoint("TOPRIGHT", -34, -54);
search.SetHeight(20);
search.SetAutoFocus(false);
search.SetScript("OnEscapePressed", () => search.ClearFocus());
search.SetScript("OnEnterPressed", () => search.ClearFocus());
search.SetScript("OnTextChanged", () => {
  scroll.SetVerticalScroll(0);
  refresh();
});

const [scroll, list] = win.scroll();
scroll.SetPoint("TOPLEFT", 12, -80);
scroll.SetPoint("BOTTOMRIGHT", -32, 30);
scroll.HookScript("OnSizeChanged", () => refresh());

text(root, "OVERLAY", "GameFontDisableSmall")
  .point("BOTTOMLEFT", 14, 12)
  .set("Click to emote at your target. Right-click to add or remove a favourite.");

const cells: Button[] = [];

function cell(i: number): Button {
  let b = cells[i];
  if (b !== undefined) return b;
  b = cells[i] = button(undefined, list, "UIPanelButtonTemplate").size(CELL_W - 4, CELL_H - 2).done();
  b.RegisterForClicks("LeftButtonUp", "RightButtonUp");
  b.SetScript("OnClick", (_self: unknown, btn: string) => click(shown[i], btn));
  return b;
}

function click(emote: Emote | undefined, btn: string): void {
  if (emote === undefined) return;
  if (btn === "RightButton") {
    db.data.favourites[emote.token] = db.data.favourites[emote.token] ? undefined : true;
    return refresh();
  }
  if (C_ChatInfo.PerformEmote(emote.token)) print("|cffffd100Emotes|r: the game won't allow /" + emote.name + " from here.");
}

const labels: [string, FontString][] = [];
function refresh(): void {
  if (!root.IsShown()) return;
  emotes ??= readEmotes();
  shown = filter(emotes, db.data.tab, (search.GetText() as string | undefined) ?? "", db.data.favourites);
  const width = (readable(scroll.GetWidth(), 450) as number | undefined) ?? 450;
  const columns = math.max(1, math.floor(width / CELL_W));
  list.SetHeight(math.max(1, math.ceil(shown.length / columns) * CELL_H));
  for (const [name, label] of labels) label.SetTextColor(1, name === db.data.tab ? 0.82 : 1, name === db.data.tab ? 0 : 1);
  for (let i = 0; i < math.max(shown.length, cells.length); i++) {
    const emote = shown[i];
    if (emote === undefined) {
      cells[i]?.Hide();
      continue;
    }
    const b = cell(i);
    b.ClearAllPoints();
    b.SetPoint("TOPLEFT", (i % columns) * CELL_W, -math.floor(i / columns) * CELL_H);
    b.SetText((db.data.favourites[emote.token] ? "* " : "") + emote.name);
    b.Show();
  }
}

for (let i = 0; i < TABS.length; i++) {
  const name = TABS[i];
  const tab = button(undefined, root).size(84, 20).point("TOPLEFT", 14 + i * 88, -30).done();
  tab.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
  labels.push([name, text(tab, "OVERLAY", "GameFontHighlightSmall").point("CENTER").set(name).done()]);
  tab.SetScript("OnClick", () => {
    db.data.tab = name;
    scroll.SetVerticalScroll(0);
    refresh();
  });
}

export function toggle(): void {
  if (root.IsShown()) return root.Hide();
  root.Show();
  refresh();
}
