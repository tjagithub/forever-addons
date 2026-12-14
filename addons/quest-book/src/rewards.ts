// Asks the server for the items each quest pays out. It answers for quests that are not in the log.
export interface Reward { item: number; choice: boolean }

const AT_ONCE = 20, SETTLE = 1, GIVE_UP = 4;

type Info = (this: void, i: number, id: number) => LuaMultiReturn<unknown[]>;

function collect(id: number): Reward[] {
  // Undocumented functions; typed here so their several results are not packed into a table.
  const reward = GetQuestLogRewardInfo as Info, choice = GetQuestLogChoiceInfo as Info;
  const found: Reward[] = [];
  for (let i = 1; i <= ((GetNumQuestLogRewards(id) as number | undefined) ?? 0); i++) {
    const [, , , , , item] = reward(i, id);
    if (item !== undefined) found.push({ item: item as number, choice: false });
  }
  for (let i = 1; i <= ((GetNumQuestLogChoices(id) as number | undefined) ?? 0); i++) {
    const [, , , , , item] = choice(i, id);
    if (item !== undefined) found.push({ item: item as number, choice: true });
  }
  return found;
}

export class Loader {
  readonly rewards: Record<number, Reward[] | undefined> = {};
  private queue: number[] = [];
  private waiting: { id: number; since: number; loaded?: number }[] = [];
  private at = 0;

  add(ids: number[]): void {
    const queued: Record<number, boolean> = {};
    for (const id of this.queue) queued[id] = true;
    for (const id of ids) if (this.rewards[id] === undefined && !queued[id]) this.queue.push(id);
  }

  /** The server's answer to a request. */
  loaded(id: number, now: number): void {
    for (const w of this.waiting) if (w.id === id) w.loaded = now;
  }

  get left(): number {
    return this.queue.length - this.at + this.waiting.length;
  }

  /** Reads what has arrived and asks for more. */
  step(now: number): void {
    const still: typeof this.waiting = [];
    for (const w of this.waiting) {
      const ready = w.loaded !== undefined && (HaveQuestRewardData(w.id) || now - w.loaded >= SETTLE);
      if (ready || now - w.since >= GIVE_UP) this.rewards[w.id] = collect(w.id);
      else still.push(w);
    }
    this.waiting = still;
    while (this.waiting.length < AT_ONCE && this.at < this.queue.length) {
      const id = this.queue[this.at++];
      this.waiting.push({ id, since: now });
      C_QuestLog.RequestLoadQuestByID(id);
    }
  }
}
