import "./setup";
import { expect, finish, test } from "@forever/testing";
import { ALL, ANIMATED, FAVOURITES, filter, readEmotes } from "../src/emotes";
import { toggle } from "../src/window";

const g = _G as unknown as Record<string, unknown>;
g["MAXEMOTEINDEX"] = 5;
g["EMOTE1_TOKEN"] = "WAVE";
g["EMOTE1_CMD1"] = "/wave";
g["EMOTE3_TOKEN"] = "AGREE";
g["EMOTE3_CMD1"] = "/agree";
g["EMOTE5_TOKEN"] = "WAVE";
g["EMOTE5_CMD1"] = "/wave";
g["EmoteList"] = ["WAVE"];
g["C_ChatInfo"] = { PerformEmote: () => false };

test("reads the client's emotes, skipping gaps and repeats", () => {
  const emotes = readEmotes();
  expect(emotes.length).toBe(2);
  expect(emotes[0].name).toBe("agree");
  expect(emotes[1].animated).toBe(true);
});

test("filters by tab and search", () => {
  const emotes = readEmotes();
  expect(filter(emotes, ALL, "AG", {}).length).toBe(1);
  expect(filter(emotes, ANIMATED, "", {})[0].token).toBe("WAVE");
  expect(filter(emotes, FAVOURITES, "", { AGREE: true }).length).toBe(1);
});

test("opens and closes", () => {
  toggle();
  toggle();
});

finish();
