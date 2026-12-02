import { unitPosition } from "@forever/kit/map";
import { readable } from "@forever/kit/secret";
import { subFromWorld } from "./terrain";

export interface Member {
  cont: number;
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
}

/** Party or raid members whose position the game reveals; hidden ones (instances, secrets) are left out. */
export const members: Member[] = [];

export function trackGroup(): boolean {
  const raid = IsInRaid() === true;
  const count = ((raid ? GetNumGroupMembers() : GetNumSubgroupMembers()) as number | undefined) ?? 0;
  let n = 0;
  let changed = false;
  for (let i = 1; i <= count; i++) {
    const unit = (raid ? "raid" : "party") + i;
    if (raid && readable(UnitIsUnit(unit, "player"), false) === true) continue;
    const [instance, north, west] = unitPosition(unit);
    if (instance !== 0 && instance !== 1) continue;
    const [x, y] = subFromWorld(north, west);
    let m = members[n];
    if (m === undefined) {
      m = { cont: -1, x: 0, y: 0, r: 1, g: 1, b: 1 };
      members[n] = m;
    }
    n++;
    if (m.cont === instance && math.abs(m.x - x) + math.abs(m.y - y) < 0.05) continue;
    const [, cls] = UnitClass(unit);
    const [r, g, b] = GetClassColor(readable(cls, undefined));
    m.cont = instance;
    m.x = x;
    m.y = y;
    m.r = r;
    m.g = g;
    m.b = b;
    changed = true;
  }
  if (members.length !== n) changed = true;
  while (members.length > n) members.pop();
  return changed;
}
