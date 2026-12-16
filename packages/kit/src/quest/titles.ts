import { readable } from "../secret";

interface TitleButton extends Button {
  questID?: number;
  Text: FontString;
}
declare const QuestScrollFrame: Frame & {
  titleFramePool: { EnumerateActive(): LuaIterable<LuaMultiReturn<[TitleButton, boolean]>> };
  Contents: Frame & { Layout(): void };
};

/** Adds text after the titles in the quest log; suffix gives it for a quest, undefined for none. */
export function decorateTitles(suffix: (questID: number) => string | undefined): void {
  let grew = false;
  for (const [button] of QuestScrollFrame.titleFramePool.EnumerateActive()) {
    const extra = button.questID !== undefined ? suffix(button.questID) : undefined;
    if (extra === undefined) continue;
    // The longer title can wrap, so grow the button and re-run the layout when that happens.
    const before = readable(button.Text.GetHeight(), 0);
    button.Text.SetText(button.Text.GetText() + " " + extra);
    const grow = readable(button.Text.GetHeight(), before) - before;
    if (grow > 0.5) {
      button.SetHeight(readable(button.GetHeight(), 0) + grow);
      grew = true;
    }
  }
  if (grew) QuestScrollFrame.Contents.Layout();
}
