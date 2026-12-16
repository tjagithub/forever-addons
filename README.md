# Forever addons

TypeScript addons for World of Warcraft: Forever (1.60.1, `## Interface: 16001`), compiled to one Lua file per addon.

## Layout

| Path | What |
|---|---|
| `packages/types` | WoW API types generated from Blizzard's docs, plus hand-written core (`core.d.ts`) |
| `packages/kit` | Fluent library: `events`, `ui`, `slash`, `store`, `combat`, `secret`, `map` (import `@forever/kit/<section>`) |
| `packages/build` | `forever` CLI: compile, tree-shake, TOC, link, watch, scaffold |
| `packages/testing` | LuaJIT mock client and a tiny test runner |
| `addons/*` | One addon per folder; `package.json` `wow` block drives the TOC |

## Commands

```sh
bun install
task new -- MyAddon   # scaffold addons/my-addon
task dev              # rebuild on save, then /reload in game
task build            # dist/<Name>/<Name>.toc + <Name>.lua
task link             # symlink dist/<Name> into _forever_/Interface/AddOns
task test             # *.test.ts -> Lua, run under LuaJIT against the mock
task check            # typecheck, test and build every workspace (turbo, cached); -- --affected for changes since main
task types            # regenerate API types after a game patch (git pull ~/lib/Gethe/wow-ui-source@forever first)
```

## Build pipeline

1. TypeScript type-checks the addon against the generated API.
2. Rolldown bundles the same sources only to learn which exports are used.
3. A TypeScript transformer drops unused declarations, keeping types intact for TSTL.
4. TSTL bundles the rest into one Lua 5.1 file; unreachable modules are pruned and every `require` is verified.

## Secret values

Combat data that Blizzard hides is typed `MaybeSecret<T>`. Comparing or doing math on it fails to compile.
Pass it to widgets that accept secrets (`StatusBar:SetValue`, `FontString:SetText`), or narrow it with `issecretvalue()` or `readable()` from `@forever/kit/secret`.

## Map positions

`@forever/kit/map` converts between world points (instance id, yards north and west, as `UnitPosition` gives them) and map points (uiMapID, u and v from 0 to 1).
It covers what Forever does differently: continents use the Classic uiMapIDs (Eastern Kingdoms 1415, Kalimdor 1414), and `C_Map.GetMapPosFromWorldPos` gives nothing usable, so `worldToMap` places the continent map from its zones instead.
It also wraps the game's user waypoint (`setWaypoint`, `getWaypoint`, `clearWaypoint`). Functions return Lua multiple values, with undefined first when there is no answer.

## Quest Book

`/questbook` or `/qb` lists every quest your character can take, by zone, with chains drawn as trees. It reads [QuestieDB](https://github.com/Questie/QuestieDB) while the game runs, so that addon must be installed. Drag or scroll to move around (Shift+wheel goes sideways), and Ctrl+wheel zooms.

## Jukebox

`/jukebox` or `/jb` lists the game's music by collection, with search, favourites, shuffle and repeat. Music carries on with the window closed, where a draggable miniplayer takes over, and Stop hands the sound back to the zone.
Its track list is generated from game files and is not committed: see the header of `addons/jukebox/tools/data.ts`.

## Tweaks

`/tweaks` or `/tw` changes settings the game's own options leave out, such as maximum zoom, nameplate range and screen glow.
Common ones are grouped by subject, "All settings" and search reach every setting the client has, and each can be reset to default.

## Emotes

`/emotes` lists every emote the client has, with search and favourites, and tabs for the animated and voiced ones. Clicking one performs it at your target.

## Quest Book upgrades

`/qb upgrades`, or the Upgrades button, lists quests near your level whose rewards beat what you wear. Click one for a waypoint to the first quest of its chain.

The button at the top of the list picks who judges the gear: Upgrade Scout, GearQuest Forever or item level. GearQuest is offered when installed. Upgrade Scout also needs `UpgradeScoutNS = ns` added under the first line of code in your installed copy's `Core.lua`, and an update of that addon removes it. A star marks a zone in the sidebar, and a quest in the tree and its small map, that rewards an upgrade.

## Condensed Tooltips

Packs the quality, bind, unique and slot lines of item tooltips into icons, and writes what Strength, Agility, Stamina and Intellect are worth to your character after each. `/ctt stats` turns that off.

## Energy Pips

Shows energy as a row of pips of 5, in blocks of 20, with the pip that is filling up pulsing. Combo points sit on the target's nameplate, or above the energy bar when it has none. Drag it to move it; `/pips` hides or shows it.

## World Relief boats

With ship ports shown, boats move on the World Relief map once their timing is known. Ride a route for half a minute and its boat appears; a second ride a few hours later corrects the loop time. Nothing is shared between players, and a server restart puts a boat out until you ride it again.

## World Relief data

World Relief's `src/*-data.ts` files are generated from game files and are not committed.
Extract the inputs each `addons/world-relief/tools/*.ts` header lists, then run `bun run --cwd addons/world-relief data <extract dir> <OpenMap addon dir> <navbake dir>`.
Step masks come from a TrinityCore navmesh bake (see `packages/travel/tools/walk/mask.cpp`).

## Status

Development is paused. Not finished or not tried in game:

- World Relief step masks and the trench exit: built and tested offline, never walked in game.
- World Relief boats: timings are learned from rides, so each route needs a first ride.
- Spawn Info: new, lightly tested.
- Walk/straight route ratio is 1.43, so walking times are rough.

## Writing lean Lua through TypeScript

- Callbacks the game calls need `this: void` in their type, or TSTL adds a `self` parameter.
- Hot paths: use `for (const i of $range(1, n))` for numeric loops. Avoid array spread, `forEach`, `map` and string methods, which pull in TSTL runtime helpers.
- Use Lua's `string.*`/`table.*` (typed by `lua-types`) instead of JS string methods.
- Keep module top levels free of side effects, so unused modules drop out.
- TypeScript is pinned to 6.0.2: TSTL needs the JS compiler API, which TypeScript 7 removed.
