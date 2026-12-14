// Whether an item beats what is worn, judged by what each is worth: a stat score or the item level.
const SLOTS: Record<string, number[] | undefined> = {
  INVTYPE_HEAD: [1], INVTYPE_NECK: [2], INVTYPE_SHOULDER: [3], INVTYPE_CHEST: [5], INVTYPE_ROBE: [5],
  INVTYPE_WAIST: [6], INVTYPE_LEGS: [7], INVTYPE_FEET: [8], INVTYPE_WRIST: [9], INVTYPE_HAND: [10],
  INVTYPE_FINGER: [11, 12], INVTYPE_TRINKET: [13, 14], INVTYPE_CLOAK: [15], INVTYPE_WEAPON: [16, 17],
  INVTYPE_2HWEAPON: [16], INVTYPE_WEAPONMAINHAND: [16], INVTYPE_WEAPONOFFHAND: [17], INVTYPE_SHIELD: [17],
  INVTYPE_HOLDABLE: [17], INVTYPE_RANGED: [18], INVTYPE_RANGEDRIGHT: [18], INVTYPE_THROWN: [18], INVTYPE_RELIC: [18],
};
const ARMOUR = 4;

export interface Item {
  id: number;
  equipLoc: string;
  classId: number;
  subclass: number;
  worth: number;
}

export interface Worn {
  worth: number;
  equipLoc: string;
  classId: number;
  subclass: number;
}

export interface Gain { slot: number; gain: number; was: number }

/** How much `item` adds over the weakest slot it could go in, or nothing if it is no better. */
export function upgrade(item: Item, worn: (this: void, slot: number) => Worn | undefined): Gain | undefined {
  const slots = SLOTS[item.equipLoc];
  if (slots === undefined) return undefined;
  const main = worn(16);
  let best: Gain | undefined;
  for (const slot of slots) {
    let now = worn(slot);
    // A two-hander fills both hands.
    if (slot === 17 && main?.equipLoc === "INVTYPE_2HWEAPON") now = main;
    // A one-hander only goes in the off hand of someone already holding a weapon there.
    if (slot === 17 && item.equipLoc === "INVTYPE_WEAPON" && now?.classId !== 2) continue;
    // Mail is not traded for cloth, however high its level. Cloaks are all cloth.
    if (slot !== 15 && item.classId === ARMOUR && now?.classId === ARMOUR && item.subclass >= 1 && item.subclass <= 4 &&
      now.subclass >= 1 && now.subclass <= 4 && item.subclass < now.subclass) continue;
    const was = now?.worth ?? 0, gain = item.worth - was;
    if (gain > 0 && (best === undefined || gain > best.gain)) best = { slot, gain, was };
  }
  return best;
}
