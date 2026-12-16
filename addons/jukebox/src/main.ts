import { slash } from "@forever/kit/slash";
import { player, toggle, toggleMusic } from "./window";

slash("JUKEBOX", "/jukebox", "/jb")
  .on("play", () => toggleMusic())
  .on("stop", () => player.stop())
  .on("next", () => player.next())
  .fallback(toggle);
