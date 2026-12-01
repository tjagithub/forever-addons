/** The value if Lua may read it, otherwise fallback. */
export function readable<T>(value: MaybeSecret<T>, fallback: T): T {
  return issecretvalue(value) ? fallback : value;
}

/** Calls fn only when value is readable; secret values skip the branch. */
export function whenReadable<T>(value: MaybeSecret<T>, fn: (this: void, value: T) => void): void {
  if (!issecretvalue(value)) fn(value);
}
