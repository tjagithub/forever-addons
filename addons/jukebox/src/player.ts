export interface Track {
  id: number;
  collection: string;
  title: string;
  seconds: number;
}

export interface Modes {
  shuffle: boolean;
  repeat: boolean;
}

/** Plays one track after another from a queue. PlayMusic loops, so a timer moves it on. */
export class Player {
  current: Track | undefined;
  started = 0;
  private queue: Track[] = [];
  private at = 0;
  // C_Timer.After cannot be cancelled, so a timer only acts if no other track has started since.
  private turn = 0;
  private readonly heard: number[] = [];

  constructor(private readonly modes: () => Modes, private readonly changed: (this: void) => void) {}

  /** Plays queue[index]; the queue is what next and previous move through. */
  play(queue: Track[], index: number): void {
    this.queue = queue;
    this.heard.length = 0;
    this.start(index);
  }

  next(): void {
    const n = this.queue.length;
    if (this.current === undefined || n === 0) return;
    this.heard.push(this.at);
    let to = (this.at + 1) % n;
    // A shuffle picks any track but the one just heard.
    if (this.modes().shuffle && n > 1) to = (this.at + math.random(1, n - 1)) % n;
    this.start(to);
  }

  previous(): void {
    const n = this.queue.length;
    if (this.current === undefined || n === 0) return;
    this.start(this.heard.pop() ?? (this.at + n - 1) % n);
  }

  /** Stops, which hands the sound back to the zone's own music. */
  stop(): void {
    this.turn++;
    if (this.current === undefined) return;
    this.current = undefined;
    StopMusic();
    this.changed();
  }

  private start(index: number): void {
    const track = this.queue[index];
    if (track === undefined) return;
    this.at = index;
    this.current = track;
    this.started = GetTime();
    const turn = ++this.turn;
    PlayMusic(track.id);
    C_Timer.After(track.seconds, () => {
      if (turn === this.turn) this.ended();
    });
    this.changed();
  }

  private ended(): void {
    if (this.modes().repeat) this.start(this.at);
    else this.next();
  }
}
