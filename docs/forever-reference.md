# WoW Forever addon development: reference data

Gathered on 2026-12-01. Client: World of Warcraft: Forever 1.60.1 build 71139 (internal name "Camelot").

## Client facts
| Item | Value | Source |
|---|---|---|
| `## Interface:` | `16001` | GetBuildInfo() in BlizzardInterfaceResources README |
| WOW_PROJECT_ID | `WOW_PROJECT_CAMELOT` (18) | Blizzard_ProjectConstants/Camelot/ProjectConstants.lua |
| TOC [Family] / [Game] | `Mainline` / `Camelot` | BlizzardInterfaceResources README |
| TOC suffix | `MyAddon_Forever.toc` (alias of `_Camelot`) | warcraft.wiki.gg Patch 1.60.1 API notes |
| LE_EXPANSION_LEVEL_CURRENT | 0 (Classic) | BlizzardInterfaceResources README |

The API is the Mainline (12.1.5) API, not the Classic Era API. Midnight addon restrictions apply.
Combat data comes back as "secret values": addons can display them but cannot read or compare them.

## Local clones (~/lib)
- `~/lib/Gethe/wow-ui-source@forever`: Blizzard FrameXML/Lua source of the Forever client.
  - `Interface/AddOns/Blizzard_APIDocumentationGenerated`: 286 namespaces, ~6,600 functions, with secret flags (`SecretArguments`, `SecretWhenUnitAuraRestricted`, `SecretWhenCooldownsRestricted`, ...).
  - Forever-only UI: `Blizzard_LegacySystem`, `Blizzard_LegacyChallengeTracker`, `*/Camelot/` folders.
- `~/lib/Ketho/BlizzardInterfaceResources@forever`: in-game dumps of GlobalAPI, Events, CVars, Frames, Templates, Mixins, AtlasInfo, GlobalStrings.
- `~/lib/Ketho/vscode-wow-api@master`: Lua LS annotations (VS Code extension "WoW API"). No Forever-specific annotations; the Mainline ones apply.

Update with `git -C <path> pull --depth 1`.

## Web references
- https://warcraft.wiki.gg/wiki/World_of_Warcraft:_Forever
- https://warcraft.wiki.gg/wiki/Patch_1.60.1/API_changes/notes
- https://warcraft.wiki.gg/wiki/Secret_Values
- https://news.blizzard.com/en-us/article/24246290/combat-philosophy-and-addon-disarmament-in-midnight

## Existing Forever addons to study (GitHub)
- Atraeau/WoW-Addons: dev workspace, deploy/scaffold tooling, generated API reference.
- cjber/forever-core: shared library (tracker column, report window, settings).
- neroxrw/foreverauras: aura display within the secret-value rules.
- swirllyman/DoesItDie: DoT damage overlay on the target health bar.
- Krelock/NodeSight, TylerAkins/forever-quest-pins: minimap and world map pins.
- markgravity/ImprovedForever: gamepad tweaks.
- TheMizeGuy/WowForeverAddonWeight: addon performance profiler.
