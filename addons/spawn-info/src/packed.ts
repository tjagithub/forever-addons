/** The numbers in a packed string, in order. */
export function numbers(packed: string): number[] {
  const out: number[] = [];
  for (const [n] of string.gmatch(packed, "[%d%.]+")) out.push(tonumber(n) ?? 0);
  return out;
}
