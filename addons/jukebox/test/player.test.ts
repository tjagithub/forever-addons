import { expect, finish, test } from "@forever/testing";
import { collections, filter } from "../src/library";
import { Player, type Track } from "../src/player";

const g = _G as unknown as Record<string, unknown>;
const played: number[] = [];
let stops = 0;
let ring: (this: void) => void = () => {};
stub("PlayMusic", (id: number) => played.push(id));
stub("StopMusic", () => stops++);
stub("GetTime", () => 0);
g["C_Timer"] = {
  After: (_s: number, fn: (this: void) => void) => {
    ring = fn;
  },
};

const tracks: Track[] = [
  { id: 1, collection: "Cities", title: "Stormwind", seconds: 60 },
  { id: 2, collection: "Taverns", title: "Dwarf 1", seconds: 30 },
  { id: 3, collection: "Cities", title: "Orgrimmar", seconds: 45 },
];
const modes = { shuffle: false, repeat: false };
const player = new Player(() => modes, () => {});

test("moves on when a track's time is up, and wraps", () => {
  player.play(tracks, 2);
  ring();
  expect(player.current?.id).toBe(1);
  player.previous();
  expect(player.current?.id).toBe(3);
});

test("repeat plays the same track again", () => {
  modes.repeat = true;
  ring();
  expect(played[played.length - 1]).toBe(3);
  modes.repeat = false;
});

test("shuffle never repeats the track just heard", () => {
  modes.shuffle = true;
  for (let i = 0; i < 20; i++) {
    const before = player.current?.id;
    player.next();
    expect(player.current?.id !== before).toBe(true);
  }
});

test("a stopped track's timer does nothing", () => {
  const before = played.length;
  player.play(tracks, 0);
  const stale = ring;
  player.stop();
  stale();
  expect(played.length).toBe(before + 1);
  stops = 0;
  player.play(tracks, 0);
});

test("stop hands the music back once", () => {
  player.stop();
  player.stop();
  expect(stops).toBe(1);
});

test("filters by collection, search and favourites", () => {
  expect(filter(tracks, "Cities", "ORG", {})[0]?.id).toBe(3);
  expect(filter(tracks, "Favourites", "", { [2]: true }).length).toBe(1);
  expect(collections(tracks).join(",")).toBe("All tracks,Favourites,Cities,Taverns");
});

finish();
