import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { toggleUpgrades } from "./upgrades";
import { changed, toggle } from "./window";

events.on("QUEST_LOG_UPDATE", changed).on("QUEST_TURNED_IN", changed);
slash("QUESTBOOK", "/questbook", "/qb")
  .on("upgrades", toggleUpgrades)
  .fallback(toggle);
