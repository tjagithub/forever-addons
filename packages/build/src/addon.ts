import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { distRoot, repoRoot } from "./paths";

export interface AddonMeta {
  name: string;
  title?: string;
  notes?: string;
  author?: string;
  interface?: number;
  savedVariables?: string[];
  savedVariablesPerCharacter?: string[];
  dependencies?: string[];
  optionalDependencies?: string[];
  iconTexture?: string;
  category?: string;
}

export interface Addon {
  dir: string;
  name: string;
  version: string;
  entry: string;
  tsconfig: string;
  distDir: string;
  meta: AddonMeta;
}

export function loadAddon(dir: string): Addon {
  const abs = resolve(repoRoot, dir);
  const pkg = JSON.parse(readFileSync(join(abs, "package.json"), "utf8"));
  const meta: AddonMeta | undefined = pkg.wow;
  if (!meta?.name) throw new Error(`${abs}/package.json needs a "wow": { "name": ... } block`);
  return {
    dir: abs,
    name: meta.name,
    version: pkg.version ?? "0.0.0",
    entry: join(abs, "src/main.ts"),
    tsconfig: join(abs, "tsconfig.json"),
    distDir: join(distRoot, meta.name),
    meta,
  };
}

export function listAddons(): string[] {
  const root = join(repoRoot, "addons");
  if (!existsSync(root)) return [];
  return readdirSync(root)
    .map((d) => join(root, d))
    .filter((d) => existsSync(join(d, "package.json")));
}

export function renderToc(a: Addon): string {
  const m = a.meta;
  const line = (key: string, value: string | number | string[] | undefined) =>
    value === undefined || (Array.isArray(value) && value.length === 0) ? [] : [`## ${key}: ${Array.isArray(value) ? value.join(", ") : value}`];
  return [
    ...line("Interface", m.interface ?? 16001),
    ...line("Title", m.title ?? m.name),
    ...line("Notes", m.notes),
    ...line("Author", m.author),
    ...line("Version", a.version),
    ...line("SavedVariables", m.savedVariables),
    ...line("SavedVariablesPerCharacter", m.savedVariablesPerCharacter),
    ...line("Dependencies", m.dependencies),
    ...line("OptionalDeps", m.optionalDependencies),
    ...line("IconTexture", m.iconTexture),
    ...line("Category", m.category),
    "",
    `${m.name}.lua`,
    "",
  ].join("\n");
}
