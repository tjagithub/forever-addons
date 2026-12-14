import { readable } from "@forever/kit/secret";
import { store } from "@forever/kit/store";
import { button, panel, text } from "@forever/kit/ui";
import { ROW_H, Row } from "./row";
import { entries, TABS, type Entry } from "./view";

const TAB_W = 140;

const db = store("TweaksDB", {
  tab: TABS[0],
  window: { point: "CENTER", x: 0, y: 0, width: 620, height: 440 },
});
const win = panel("TweaksFrame", "Tweaks", 520, 320);
const root = win.root;
root.SetFrameStrata("DIALOG");
db.ready((d) => win.bind(d.window));

let shown: Entry[] = [];
const rows: Row[] = [];

const search = CreateFrame("EditBox", undefined, root, "InputBoxTemplate");
search.SetPoint("TOPLEFT", TAB_W + 20, -30);
search.SetPoint("TOPRIGHT", -34, -30);
search.SetHeight(20);
search.SetAutoFocus(false);
search.SetScript("OnEscapePressed", () => search.ClearFocus());
search.SetScript("OnEnterPressed", () => search.ClearFocus());
search.SetScript("OnTextChanged", () => {
  scroll.SetVerticalScroll(0);
  refresh();
});

const [scroll, list] = win.scroll();
scroll.SetPoint("TOPLEFT", TAB_W + 12, -56);
scroll.SetPoint("BOTTOMRIGHT", -32, 34);
scroll.HookScript("OnVerticalScroll", () => draw());
scroll.HookScript("OnSizeChanged", () => draw());

const status = text(root, "OVERLAY", "GameFontDisableSmall").point("BOTTOMLEFT", 14, 14).point("BOTTOMRIGHT", -24, 14).justify("LEFT").done();
const HINT = "Hover a setting for its details. Reset puts back the game's default.";

// Only the rows on screen exist; they move down the list as it scrolls.
function draw(): void {
  if (!root.IsShown()) return;
  const from = math.floor(((readable(scroll.GetVerticalScroll(), 0) as number | undefined) ?? 0) / ROW_H);
  const fits = math.ceil(((readable(scroll.GetHeight(), 350) as number | undefined) ?? 350) / ROW_H) + 1;
  const count = math.max(fits, rows.length);
  for (let i = 0; i < count; i++) {
    const entry = i < fits ? shown[from + i] : undefined;
    if (entry === undefined) {
      rows[i]?.hide();
      continue;
    }
    rows[i] ??= new Row(list, (problem) => {
      status.SetText(problem ?? HINT);
      draw();
    });
    rows[i].show(entry, from + i, list);
  }
}

const labels: [string, FontString][] = [];
function refresh(): void {
  shown = entries(db.data.tab, (search.GetText() as string | undefined) ?? "");
  list.SetHeight(math.max(1, shown.length * ROW_H));
  for (const [name, label] of labels) label.SetTextColor(1, name === db.data.tab ? 0.82 : 1, name === db.data.tab ? 0 : 1);
  draw();
}

for (let i = 0; i < TABS.length; i++) {
  const name = TABS[i];
  const tab = button(undefined, root).size(TAB_W - 10, 22).point("TOPLEFT", 12, -32 - i * 22).done();
  tab.SetHighlightTexture("Interface\\QuestFrame\\UI-QuestTitleHighlight", "ADD");
  labels.push([name, text(tab, "OVERLAY", "GameFontHighlightSmall").point("LEFT", 2, 0).set(name).done()]);
  tab.SetScript("OnClick", () => {
    db.data.tab = name;
    search.SetText("");
    scroll.SetVerticalScroll(0);
    refresh();
  });
}

export function toggle(): void {
  if (root.IsShown()) return root.Hide();
  root.Show();
  status.SetText(HINT);
  refresh();
}

/** Adds a page under Options > AddOns that opens the window. */
export function register(): void {
  const page = CreateFrame("Frame");
  const open = button(undefined, page, "UIPanelButtonTemplate").size(160, 24).point("TOPLEFT", 16, -16).done();
  open.SetText("Open Tweaks");
  open.SetScript("OnClick", () => {
    if (!root.IsShown()) toggle();
  });
  Settings.RegisterAddOnCategory(Settings.RegisterCanvasLayoutCategory(page, "Tweaks"));
}
