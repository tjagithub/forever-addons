import { slash } from "@forever/kit/slash";
import { register, toggle } from "./window";
import { compartment } from "@forever/kit/compartment";

register();
slash("TWEAKS", "/tweaks", "/tw").fallback(toggle);
compartment({
  icon: "Interface\\Icons\\INV_Misc_Wrench_01",
  title: "Tweaks",
  lines: () => ["Click to open the hidden settings."],
  click: toggle,
});
