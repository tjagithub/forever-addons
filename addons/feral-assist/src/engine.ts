import { readable } from "@forever/kit/secret";
import { db, Mode } from "./config";
import { book, Key } from "./spells";
import { comboPoints, remaining } from "./state";

export interface Snapshot {
  cp: number;
  rake: number;
  rip: number;
  ff: number;
  longFight: boolean;
  shred: boolean;
}

function decide(mode: Mode, auto: boolean): boolean {
  return mode === "always" || (mode === "auto" && auto);
}

export function snapshot(): Snapshot {
  const grouped = IsInGroup() === true;
  const kind = readable(UnitClassification("target"), "normal");
  const tough = kind === "elite" || kind === "rareelite" || kind === "worldboss";
  return {
    cp: comboPoints(),
    rake: remaining("rake"),
    rip: remaining("rip"),
    ff: remaining("ff"),
    longFight: decide(db.data.rip, tough || grouped),
    shred: decide(db.data.shred, grouped),
  };
}

/** Feral cat priority: finish at 5 combo points, keep Rake up, otherwise build. */
export function pick(s: Snapshot): Key | undefined {
  if (book.ff && s.longFight && s.ff < 1) return "ff";
  if (s.cp >= 5) {
    if (book.rip && s.longFight && s.rip < 1) return "rip";
    if (book.bite) return "bite";
    if (book.rip && s.rip < 1) return "rip";
  }
  if (book.rake && s.rake < 1 && s.cp < 5) return "rake";
  if (s.shred && book.shred) return "shred";
  return book.claw ? "claw" : book.shred ? "shred" : undefined;
}

export function after(s: Snapshot, key: Key): Snapshot {
  const n = { ...s };
  const dur = book[key]?.duration ?? 0;
  if (key === "rip" || key === "bite") n.cp = 0;
  else if (key !== "ff") n.cp = math.min(5, s.cp + 1);
  if (key === "rake") n.rake = dur;
  if (key === "rip") n.rip = dur;
  if (key === "ff") n.ff = dur;
  return n;
}
