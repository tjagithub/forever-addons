#!/usr/bin/env bun
import { existsSync, lstatSync, mkdirSync, symlinkSync, unlinkSync, watch, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { type Addon, listAddons, loadAddon, renderToc } from "./addon";
import { BuildError, compile } from "./compile";
import { distRoot, nearestTsconfig, repoRoot } from "./paths";
import { scaffold } from "./scaffold";

const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;

async function buildAddon(a: Addon): Promise<void> {
  const { bytes, ms } = await compile(a.entry, join(a.distDir, `${a.name}.lua`), a.tsconfig);
  writeFileSync(join(a.distDir, `${a.name}.toc`), renderToc(a));
  console.log(`built ${a.name}: ${kb(bytes)} in ${ms} ms -> ${relative(repoRoot, a.distDir)}`);
}

async function build(dirs: string[]): Promise<boolean> {
  let ok = true;
  for (const dir of dirs.length ? dirs : listAddons()) {
    try {
      await buildAddon(loadAddon(dir));
    } catch (e) {
      ok = false;
      console.error(e instanceof BuildError ? e.message : e);
    }
  }
  return ok;
}

async function test(entries: string[]): Promise<boolean> {
  const found = entries.length
    ? entries.map((e) => resolve(e))
    : [...new Bun.Glob("{packages,addons}/*/test/**/*.test.ts").scanSync({ cwd: repoRoot, absolute: true })];
  let ok = true;
  for (const entry of found) {
    const out = join(distRoot, "tests", `${basename(entry, ".ts")}.lua`);
    try {
      await compile(entry, out, nearestTsconfig(dirname(entry)));
    } catch (e) {
      ok = false;
      console.error(e instanceof BuildError ? e.message : e);
      continue;
    }
    console.log(`${relative(repoRoot, entry)}`);
    const run = Bun.spawnSync(["luajit", join(repoRoot, "packages/testing/mock.lua"), out], { stdout: "inherit", stderr: "inherit" });
    ok &&= run.exitCode === 0;
  }
  return ok;
}

function link(dirs: string[]): boolean {
  const target = process.env.FOREVER_ADDONS_DIR;
  if (!target || !existsSync(target)) {
    console.error("set FOREVER_ADDONS_DIR to the game's Interface/AddOns folder");
    return false;
  }
  let ok = true;
  for (const dir of dirs.length ? dirs : listAddons()) {
    const a = loadAddon(dir);
    const dest = join(target, a.name);
    const stat = lstatSync(dest, { throwIfNoEntry: false });
    if (stat && !stat.isSymbolicLink()) {
      console.error(`skip ${a.name}: ${dest} is a real folder, not a link this tool made`);
      ok = false;
      continue;
    }
    if (stat) unlinkSync(dest);
    mkdirSync(a.distDir, { recursive: true });
    symlinkSync(a.distDir, dest, "dir");
    console.log(`linked ${dest} -> ${relative(repoRoot, a.distDir)}`);
  }
  return ok;
}

function watchAll(dirs: string[]): void {
  let timer: Timer | undefined;
  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(() => void build(dirs), 120);
  };
  for (const root of ["packages", "addons"]) {
    watch(join(repoRoot, root), { recursive: true }, (_event, file) => {
      if (file && file.endsWith(".ts") && !file.includes("node_modules")) rebuild();
    });
  }
  rebuild();
  console.log("watching packages/ and addons/ (Ctrl-C to stop); /reload in game to pick up changes");
}

const [command, ...args] = process.argv.slice(2);
const commands: Record<string, () => Promise<boolean> | boolean | void> = {
  build: () => build(args),
  test: () => test(args),
  link: () => link(args),
  watch: () => watchAll(args),
  new: () => scaffold(args[0]),
};
const run = commands[command ?? ""];
if (!run) {
  console.error("usage: forever <build|test|link|watch|new> [addon dirs | test files | Name]");
  process.exit(2);
}
const ok = await run();
if (ok === false) process.exit(1);
