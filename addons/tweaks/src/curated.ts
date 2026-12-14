/** A hand-picked setting: a switch, or a number stepped between two limits. */
export type Pick =
  | { cvar: string; label: string; on?: string; off?: string }
  | { cvar: string; label: string; min: number; max: number; step: number };

export const SECTIONS: [string, Pick[]][] = [
  ["Camera", [
    { cvar: "cameraDistanceMaxZoomFactor", label: "Maximum zoom distance", min: 1, max: 2.6, step: 0.2 },
    { cvar: "cameraZoomSpeed", label: "Zoom speed", min: 5, max: 50, step: 5 },
    { cvar: "cameraYawMoveSpeed", label: "Turn speed", min: 90, max: 270, step: 15 },
    { cvar: "cameraSmoothStyle", label: "Follow style (0 never, 4 smart)", min: 0, max: 4, step: 1 },
    { cvar: "cameraTerrainTilt", label: "Tilt with the terrain" },
    { cvar: "cameraBobbing", label: "Head bobbing" },
    { cvar: "CameraKeepCharacterCentered", label: "Keep character centred" },
  ]],
  ["Nameplates", [
    { cvar: "nameplateMaxDistance", label: "Nameplate range", min: 20, max: 60, step: 5 },
    { cvar: "nameplateOccludedAlphaMult", label: "Opacity behind walls", min: 0, max: 1, step: 0.1 },
    { cvar: "nameplateMinScale", label: "Smallest size", min: 0.5, max: 1.5, step: 0.1 },
    { cvar: "nameplateSelectedScale", label: "Target's size", min: 1, max: 2, step: 0.1 },
    { cvar: "nameplateMinAlpha", label: "Far opacity", min: 0.2, max: 1, step: 0.1 },
    { cvar: "nameplateOverlapV", label: "Vertical spacing", min: 0.5, max: 2, step: 0.1 },
  ]],
  ["Names & text", [
    { cvar: "UnitNameOwn", label: "Show your own name" },
    { cvar: "UnitNameNPC", label: "Show NPC names" },
    { cvar: "UnitNameNonCombatCreatureName", label: "Show critter names" },
    { cvar: "UnitNamePlayerGuild", label: "Show guild names" },
    { cvar: "floatingCombatTextCombatDamage_v2", label: "Damage numbers" },
    { cvar: "floatingCombatTextCombatHealing_v2", label: "Healing numbers" },
    { cvar: "WorldTextScale_v2", label: "Floating text size", min: 0.5, max: 2.5, step: 0.25 },
    { cvar: "enableFloatingCombatText", label: "Scrolling combat text" },
  ]],
  ["Interface", [
    { cvar: "autoLootDefault", label: "Loot everything automatically" },
    { cvar: "autoLootRate", label: "Auto-loot delay (ms)", min: 0, max: 300, step: 25 },
    { cvar: "alwaysCompareItems", label: "Always compare items" },
    { cvar: "instantQuestText", label: "Show quest text at once" },
    { cvar: "showQuestLevel", label: "Show quest levels" },
    { cvar: "showTargetOfTarget", label: "Target of target" },
    { cvar: "statusText", label: "Numbers on health and mana bars" },
    { cvar: "xpBarText", label: "Numbers on the XP bar" },
    { cvar: "SpellQueueWindow", label: "Spell queue window (ms)", min: 0, max: 400, step: 50 },
    { cvar: "showTutorials", label: "Tutorial pop-ups" },
    { cvar: "scriptErrors", label: "Show Lua errors" },
  ]],
  ["Graphics & sound", [
    { cvar: "ffxGlow", label: "Screen glow" },
    { cvar: "ffxDeath", label: "Grey screen when dead" },
    { cvar: "weatherDensity", label: "Weather density", min: 0, max: 3, step: 1 },
    { cvar: "occludedSilhouettePlayer", label: "Silhouette when you are hidden" },
    { cvar: "findYourselfAnywhere", label: "Always highlight your character" },
    { cvar: "ResampleAlwaysSharpen", label: "Sharpen the picture" },
    { cvar: "screenshotQuality", label: "Screenshot quality", min: 1, max: 10, step: 1 },
    { cvar: "Sound_EnableSoundWhenGameIsInBG", label: "Sound while tabbed out" },
  ]],
];
