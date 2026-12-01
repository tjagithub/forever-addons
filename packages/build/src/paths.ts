import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

export const repoRoot = resolve(import.meta.dir, "../../..");
export const distRoot = join(repoRoot, "dist");

/** Nearest tsconfig.json at or above dir, stopping at the repo root. */
export function nearestTsconfig(dir: string): string {
  for (let d = dir; d.startsWith(repoRoot); d = dirname(d)) {
    const candidate = join(d, "tsconfig.json");
    if (existsSync(candidate)) return candidate;
  }
  throw new Error(`no tsconfig.json above ${dir}`);
}
