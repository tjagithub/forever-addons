import type { Track } from "./player";

export const ALL = "All tracks";
export const FAVOURITES = "Favourites";
const ORDER = ["New in Forever", "Remastered", "Classic zones", "Cities", "Taverns", "Events and moments", "Other expansions"];

/** The collections to list: everything, favourites, then those that have tracks. */
export function collections(tracks: Track[]): string[] {
  const has: Record<string, boolean | undefined> = {};
  for (const t of tracks) has[t.collection] = true;
  const out = [ALL, FAVOURITES];
  for (const name of ORDER) if (has[name]) out.push(name);
  return out;
}

/** Tracks in a collection whose title holds the search text, in any letter case. */
export function filter(tracks: Track[], collection: string, search: string, favourites: Record<number, boolean | undefined>): Track[] {
  const needle = string.lower(search);
  const out: Track[] = [];
  for (const t of tracks) {
    const within = collection === ALL || (collection === FAVOURITES ? favourites[t.id] === true : t.collection === collection);
    if (within && (needle === "" || string.find(string.lower(t.title), needle, 1, true)[0] !== undefined)) out.push(t);
  }
  return out;
}
