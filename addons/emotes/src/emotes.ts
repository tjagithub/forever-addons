export interface Emote {
  token: string;
  name: string;
  animated: boolean;
  voiced: boolean;
}

export const ALL = "All";
export const FAVOURITES = "Favourites";
export const ANIMATED = "Animated";
export const VOICED = "Voiced";
export const TABS = [ALL, FAVOURITES, ANIMATED, VOICED];

function listed(name: string): Record<string, boolean | undefined> {
  const found: Record<string, boolean | undefined> = {};
  for (const token of ((_G as unknown as Record<string, unknown>)[name] ?? []) as string[]) found[token] = true;
  return found;
}

/** Reads the client's own emote tables, so the names are in the player's language. */
export function readEmotes(): Emote[] {
  const g = _G as unknown as Record<string, unknown>;
  const animated = listed("EmoteList");
  const voiced = listed("TextEmoteSpeechList");
  const seen: Record<string, boolean | undefined> = {};
  const emotes: Emote[] = [];
  // The numbering has gaps.
  const last = (g["MAXEMOTEINDEX"] as number | undefined) ?? 1000;
  for (let i = 1; i <= last; i++) {
    const token = g[`EMOTE${i}_TOKEN`] as string | undefined;
    const command = g[`EMOTE${i}_CMD1`] as string | undefined;
    if (token === undefined || command === undefined || seen[token]) continue;
    seen[token] = true;
    emotes.push({ token, name: command.substring(1), animated: animated[token] === true, voiced: voiced[token] === true });
  }
  emotes.sort((a, b) => (a.name < b.name ? -1 : 1));
  return emotes;
}

export function filter(emotes: Emote[], tab: string, search: string, favourites: Record<string, boolean | undefined>): Emote[] {
  const needle = search.toLowerCase();
  return emotes.filter(
    (e) =>
      (needle === "" || e.name.toLowerCase().indexOf(needle) >= 0) &&
      (tab !== FAVOURITES || favourites[e.token] === true) &&
      (tab !== ANIMATED || e.animated) &&
      (tab !== VOICED || e.voiced),
  );
}
