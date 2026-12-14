import { slash } from "@forever/kit/slash";
import { toggle } from "./window";

// /emote and /em are the game's own, for custom emotes.
slash("EMOTES", "/emotes").fallback(toggle);
