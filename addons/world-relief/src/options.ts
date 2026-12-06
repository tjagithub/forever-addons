import { DEFAULTS, LIMITS, db } from "./config";
import { applyLock, invalidate } from "./window";

// Typed with an explicit this so TSTL emits colon calls on these Blizzard objects.
interface Setting {
  SetValueChangedCallback(this: Setting, fn: (this: void) => void): void;
}
interface SliderOptions {
  SetLabelFormatter(this: SliderOptions, where: unknown, fn: (this: void, value: number) => string): void;
}
interface Category {
  GetID(this: Category): number;
}

let category: Category | undefined;

type NumberKey = "exag" | "detail" | "alpha" | "trunk" | "treeMin" | "reach" | "objects" | "redraws";

function slider(cat: Category, key: NumberKey, name: string, tip: string, step: number, label: (v: number) => string): void {
  const [min, max] = LIMITS[key];
  const setting: Setting = Settings.RegisterAddOnSetting(cat, `WorldRelief_${key}`, key, db.data, "number", name, DEFAULTS[key]);
  setting.SetValueChangedCallback(invalidate);
  const options: SliderOptions = Settings.CreateSliderOptions(min, max, step);
  options.SetLabelFormatter(_G["MinimalSliderWithSteppersMixin"].Label.Right, label);
  Settings.CreateSlider(cat, setting, options, tip);
}

/** Registers the Settings > AddOns page once the saved variables are loaded. */
export function registerOptions(): void {
  db.ready((data) => {
    const cat: Category = Settings.RegisterVerticalLayoutCategory("World Relief");
    slider(cat, "exag", "Height exaggeration", "Stretches heights so hills stand out; 1 is true scale.", 0.5, (v) => `x${v}`);
    slider(cat, "detail", "Zone detail", "Most cells drawn for your current zone. Higher is finer but slower to redraw.", 500, (v) => `${v} cells`);
    slider(cat, "alpha", "Opacity", "How solid the map is when the mouse is not over it.", 0.05, (v) => `${math.floor(v * 100 + 0.5)}%`);
    const sea: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_sea", "sea", data, "boolean", "Flatten sea floor", DEFAULTS.sea);
    sea.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, sea, "Draws everything below sea level as flat water.");
    const water: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_water", "water", data, "boolean", "Fill lakes and rivers", DEFAULTS.water);
    water.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, water, "Lakes, rivers, lava and slime as flat surfaces at their real level, from the game's own liquid data.");
    const lock: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_locked", "locked", data, "boolean", "Lock position and size", DEFAULTS.locked);
    lock.SetValueChangedCallback(applyLock);
    Settings.CreateCheckbox(cat, lock, "Stops the header from moving the map and hides the resize grip.");
    const rotate: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_rotate", "rotate", data, "boolean", "Turn with character", DEFAULTS.rotate);
    rotate.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, rotate, "Keeps the way you face at the top of the map, like a rotating minimap.");
    const quests: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_quests", "quests", data, "boolean", "Show quests", DEFAULTS.quests);
    Settings.CreateCheckbox(cat, quests, "Quest givers (!) and quests in your log (?) on the map.");
    const dungeons: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_dungeons", "dungeons", data, "boolean", "Show dungeon entrances", DEFAULTS.dungeons);
    dungeons.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, dungeons, "Dungeon and raid entrances on the map, with their names on hover.");
    const ports: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_ports", "ports", data, "boolean", "Show ship ports", DEFAULTS.ports);
    ports.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, ports, "Boat docks on the map, with where each ship sails on hover.");
    const route: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_route", "route", data, "boolean", "Walking path", DEFAULTS.route);
    route.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, route, "A path to the waypoint (or, as a ghost, your corpse) that keeps off cliffs and out of water where it can.");
    const trees: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_trees", "trees", data, "boolean", "Show big trees", DEFAULTS.trees);
    trees.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, trees, "Trunks of the tallest trees, at true width, from the game's own placements.");
    const cutaway: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_cutaway", "cutaway", data, "boolean", "See through hills in front", DEFAULTS.cutaway);
    cutaway.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, cutaway, "Draws ground and trees between the camera and the map's centre at half opacity when they would hide it.");
    const buildings: Setting = Settings.RegisterAddOnSetting(cat, "WorldRelief_buildings", "buildings", data, "boolean", "Show buildings", DEFAULTS.buildings);
    buildings.SetValueChangedCallback(invalidate);
    Settings.CreateCheckbox(cat, buildings, "Buildings, ruins and city blocks as see-through black boxes, from the game's own placements.");
    slider(cat, "treeMin", "Smallest tree", "Trees shorter than this stay off the map. Lower shows more of the woods but draws more.", 5, (v) => `${v} yd`);
    slider(cat, "trunk", "Trunk height", "How far the tree trunks rise from the ground, never taller than the tree.", 5, (v) => `${v} yd`);
    slider(cat, "reach", "View detail", "Cells across the whole view. Lower makes far ground coarser and zooming out faster; far out it also shortens the view.", 2, (v) => `${(2 * v) ** 2} cells`);
    slider(cat, "objects", "Most trees and buildings", "Most trees and buildings drawn at once, nearest first. 0 draws none.", 100, (v) => `${v}`);
    slider(cat, "redraws", "Redraws per second", "How often the map redraws while the view moves. Lower is smoother for the game, choppier for the map.", 1, (v) => `${v}/s`);
    Settings.RegisterAddOnCategory(cat);
    category = cat;
  });
}

export function openOptions(): void {
  if (category !== undefined) Settings.OpenToCategory(category.GetID());
}
