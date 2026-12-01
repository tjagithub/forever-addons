import { events } from "../events";

export interface Store<T extends object> {
  /** Defaults until the addon loads, then the saved table with missing keys filled in. */
  readonly data: T;
  ready(fn: (this: void, data: T) => void): Store<T>;
}

function fill(target: Record<string, unknown>, defaults: Record<string, unknown>): void {
  for (const key in defaults) {
    const value = defaults[key];
    if (typeof value === "object" && value !== null) {
      const current = target[key];
      const child = typeof current === "object" && current !== null ? (current as Record<string, unknown>) : {};
      fill(child, value as Record<string, unknown>);
      target[key] = child;
    } else if (target[key] === undefined) {
      target[key] = value;
    }
  }
}

/** Binds a SavedVariables global (declared in the TOC) to defaults. */
export function store<T extends object>(savedVariable: string, defaults: T): Store<T> {
  const waiting: ((this: void, data: T) => void)[] = [];
  const initial = {} as T;
  fill(initial as Record<string, unknown>, defaults as Record<string, unknown>);
  let loaded = false;
  const result: { data: T } & Store<T> = {
    data: initial,
    ready(fn) {
      if (loaded) fn(result.data);
      else waiting.push(fn);
      return result;
    },
  };
  events.on("ADDON_LOADED", (name) => {
    if (loaded || name !== ADDON_NAME) return;
    const saved: Record<string, unknown> = _G[savedVariable] ?? {};
    fill(saved, defaults as Record<string, unknown>);
    _G[savedVariable] = saved;
    result.data = saved as T;
    loaded = true;
    for (const fn of waiting) fn(result.data);
  });
  return result;
}
