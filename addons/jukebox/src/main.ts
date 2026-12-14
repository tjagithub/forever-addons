import { slash } from "@forever/kit/slash";
import { player, toggle, toggleMinimap, toggleMusic } from "./window";

slash("JUKEBOX", "/jukebox", "/jb")
  .on("play", () => toggleMusic())
  .on("stop", () => player.stop())
  .on("next", () => player.next())
  .on("minimap", () => {
    const shown = toggleMinimap();
    print("|cffffd100Jukebox|r: minimap button " + (shown ? "shown." : "hidden; /jb minimap brings it back."));
  })
  .fallback(toggle);
