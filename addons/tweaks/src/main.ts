import { slash } from "@forever/kit/slash";
import { register, toggle } from "./window";

register();
slash("TWEAKS", "/tweaks", "/tw").fallback(toggle);
