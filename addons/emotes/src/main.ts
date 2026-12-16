import { slash } from "@forever/kit/slash";
import { toggle } from "./window";
import { compartment } from "@forever/kit/compartment";

// /emote and /em are the game's own, for custom emotes.
slash("EMOTES", "/emotes").fallback(toggle);
compartment({
  icon: "Interface\\Icons\\Ability_Warrior_BattleShout",
  title: "Emotes",
  lines: () => ["Click to open the emote list."],
  click: toggle,
});
