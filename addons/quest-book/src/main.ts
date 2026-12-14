import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { toggleUpgrades } from "./upgrades";
import { changed, toggle, toggleMinimap } from "./window";

events.on("QUEST_LOG_UPDATE", changed).on("QUEST_TURNED_IN", changed);
slash("QUESTBOOK", "/questbook", "/qb")
  .on("minimap", () => {
    const shown = toggleMinimap();
    print("|cffffd100Quest Book|r: minimap button " + (shown ? "shown." : "hidden; /qb minimap brings it back."));
  })
  .on("upgrades", toggleUpgrades)
  .fallback(toggle);
