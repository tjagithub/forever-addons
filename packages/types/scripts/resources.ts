// Generates generated/{framexml,undocumented,frames,templates,strings}.d.ts from Ketho's BlizzardInterfaceResources.
// Signatures come from vscode-wow-api annotations, then wow-ui-source parameter names, else (...args: any[]).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOME = process.env.HOME;
const root = join(import.meta.dir, "..");
const gen = join(root, "generated");
const BIR = process.env.WOW_RESOURCES ?? `${HOME}/lib/Ketho/BlizzardInterfaceResources@forever/Resources`;
const UI = process.env.WOW_UI_SOURCE ?? `${HOME}/lib/Gethe/wow-ui-source@forever`;
const VW = process.env.WOW_ANNOTATIONS ?? `${HOME}/lib/Ketho/vscode-wow-api@master/Annotations/Core/FrameXML`;

const read = (p: string) => readFileSync(p, "utf8");
const list = (text: string) => [...text.matchAll(/^\t"([^"]+)",$/gm)].map((m) => m[1]);
const rg = (...args: string[]) => {
  const r = Bun.spawnSync(["rg", "--no-filename", "--no-line-number", ...args], { stdout: "pipe", stderr: "inherit" });
  return r.stdout.toString().split("\n").filter(Boolean);
};
const RESERVED = new Set("break case catch class const continue debugger default delete do else enum export extends false finally for function if import in instanceof new null return super switch this throw true try typeof var void while with yield let static implements interface package private protected public await arguments eval undefined NaN Infinity globalThis".split(" "));
const isIdent = (s: string) => /^[A-Za-z_$][\w$]*$/.test(s) && !RESERVED.has(s);
const jsdoc = (s: string) => `/** ${s.replace(/\*\//g, "* /")} */`;

// Names already declared: core, Blizzard API docs, lua-types and the TS lib.
type Kind = "namespace" | "function" | "value";
const taken = new Map<string, Kind>(), members = new Set<string>();
function scan(text: string) {
  let ns: string | undefined, m: RegExpExecArray | null;
  for (const line of text.split("\n")) {
    if ((m = /^declare (?:namespace|module) ([\w.]+)/.exec(line))) taken.set((ns = m[1]).split(".")[0], "namespace");
    else if (line.startsWith("}")) ns = undefined;
    else if ((m = /^declare function (\w+)/.exec(line))) taken.set(m[1], taken.get(m[1]) ?? "function");
    else if ((m = /^declare (?:const|let|var|class|enum) (\w+)/.exec(line))) taken.set(m[1], "value");
    else if (ns && (m = /^\s+(?:function|const|let) (?:enum )?(\w+)/.exec(line))) members.add(`${ns}.${m[1]}`);
  }
}
const luaTypes = join(root, "../../node_modules/lua-types");
for (const f of ["core.d.ts", "api.d.ts", "constants.d.ts", "enums.d.ts", "events.d.ts", "structures.d.ts", "widgets.d.ts"])
  scan(read(f === "core.d.ts" ? join(root, f) : join(gen, f)));
for (const f of rg("--files", "-g", "*.d.ts", luaTypes).map((p) => p)) scan(read(f));
for (const n of "Object Function String Number Boolean Array Math Date RegExp Error JSON Promise Map Set Symbol parseInt parseFloat isNaN isFinite escape unescape decodeURI decodeURIComponent encodeURI encodeURIComponent".split(" ")) taken.set(n, "value");
const widgets = new Set([...read(join(gen, "widgets.d.ts")).matchAll(/^interface (\w+)/gm)].map((m) => m[1]));

// Signatures.
type Ann = { types: Map<string, [string, boolean]>; ret: string[] };
const PRIM: Record<string, string> = { string: "string", number: "number", integer: "number", boolean: "boolean", nil: "undefined", function: "AnyFn" };
const luaType = (t: string) => {
  const parts = t.replace(/\?$/, "").split("|").map((p) => PRIM[p]);
  return parts.some((p) => !p) ? "any" : [...new Set(parts)].join(" | ");
};
const anns = new Map<string, Ann>();
let pending: Ann = { types: new Map(), ret: [] };
for (const line of rg("-e", "^---@(param|return)\\s", "-e", "^function [\\w.]+\\(", "-g", "*.lua", VW)) {
  let m: RegExpExecArray | null;
  if ((m = /^---@param\s+(\S+?)(\??)\s+(\S+)/.exec(line))) pending.types.set(m[1], [luaType(m[3]), !!m[2] || /\?$|\bnil\b/.test(m[3])]);
  else if ((m = /^---@return\s+(\S+)/.exec(line))) pending.ret.push(luaType(m[1]));
  else if ((m = /^function ([\w.]+)\(/.exec(line))) {
    anns.set(m[1], pending);
    pending = { types: new Map(), ret: [] };
  }
}
const params = new Map<string, string[]>();
for (const line of [
  ...rg("-o", "-r", "$1\t$2", "^function ([A-Za-z_][\\w.]*)\\s*\\(([^)]*)\\)", "-g", "*.lua", UI),
  ...rg("-o", "-r", "$1\t$2", "^([A-Za-z_][\\w.]*)\\s*=\\s*function\\s*\\(([^)]*)\\)", "-g", "*.lua", UI),
]) {
  const [name, args] = line.split("\t");
  if (!params.has(name)) params.set(name, args.split(",").map((a) => a.trim()).filter(Boolean));
}
function signature(name: string): string {
  const args = params.get(name);
  if (!args) return "(...args: any[]): any";
  const ann = anns.get(name), seen = new Set<string>(), out: string[] = [];
  const typed = args.map((a) => (a === "..." ? undefined : ann?.types.get(a)));
  args.forEach((a, i) => {
    if (a === "...") return void out.push(`...args: ${luaArr(ann?.types.get("...")?.[0])}`);
    let id = isIdent(a) ? a : `${a.replace(/\W/g, "_")}_`;
    while (seen.has(id)) id += i;
    seen.add(id);
    const [t, opt] = typed[i] ?? ["any", true];
    const restOpt = typed.slice(i).every((x, j) => args[i + j] === "..." || !x || x[1]);
    out.push(opt && restOpt ? `${id}?: ${t}` : opt ? `${id}: ${t} | undefined` : `${id}: ${t}`);
  });
  const ret = !ann ? "any" : ann.ret.length === 0 ? "void" : ann.ret.length === 1 ? ann.ret[0] : `LuaMultiReturn<[${ann.ret.join(", ")}]>`;
  return `(${out.join(", ")}): ${ret}`;
}
const luaArr = (t?: string) => (!t || t === "any" ? "any[]" : /[|]/.test(t) ? `(${t})[]` : `${t}[]`);

// Functions: plain names become declare function, dotted names nest into namespaces.
type Node = { fns: string[]; kids: Map<string, Node> };
const node = (): Node => ({ fns: [], kids: new Map() });
const skipped: string[] = [];
let documented = 0;
function declareFns(names: string[], tag?: string) {
  const globals: string[] = [], tree = new Map<string, Node>();
  const prefix = tag ? `${jsdoc(tag)} ` : "";
  for (const name of [...new Set(names)].sort()) {
    const parts = name.split(".");
    if (members.has(name)) { documented++; continue; }
    if (!parts.every(isIdent)) { skipped.push(name); continue; }
    if (parts.length === 1) {
      if (taken.has(name)) continue;
      taken.set(name, "function");
      globals.push(`${prefix}declare function ${name}${signature(name)};`);
      continue;
    }
    const kind = taken.get(parts[0]);
    if (kind && kind !== "namespace") { skipped.push(name); continue; }
    taken.set(parts[0], "namespace");
    members.add(name);
    let n = tree.get(parts[0]) ?? node();
    tree.set(parts[0], n);
    for (const p of parts.slice(1, -1)) n = n.kids.get(p) ?? (n.kids.set(p, node()), n.kids.get(p)!);
    n.fns.push(`${prefix}function ${parts.at(-1)}${signature(name)};`);
  }
  const emit = (name: string, n: Node, pad: string, decl: string): string[] => [
    `${pad}${decl}namespace ${name} {`,
    ...n.fns.map((f) => `${pad}  ${f}`),
    ...[...n.kids].flatMap(([k, v]) => emit(k, v, pad + "  ", "")),
    `${pad}}`,
  ];
  return ["/** @noSelfInFile */", ...globals, ...[...tree].flatMap(([k, v]) => emit(k, v, "", "declare "))];
}
// KethoDoc's dump misses some tables addons use; take their functions from the source.
const EXTRA = new Set(["TooltipDataProcessor", "Settings", "MenuTemplates", "MenuVariants", "ColorManager", "AuraContainerUtil"]);
const extra = [...params.keys()].filter((n) => EXTRA.has(n.split(".")[0]) && n.includes("."));
const framexml = declareFns([...list(read(join(BIR, "FrameXML.lua"))), ...extra]);
const [globalApi, luaApi] = read(join(BIR, "GlobalAPI.lua")).split("local LuaAPI");
const undocumented = declareFns([...list(globalApi), ...list(luaApi)], "Undocumented: no signature in Blizzard's API docs.");

// Global frames, typed by their XML tag or CreateFrame call; mixin tables.
const tagOf = new Map<string, string>();
for (const line of [
  ...rg("-o", "-r", "$2\t$1", "<(\\w+)\\b[^>]*?\\sname=\"([A-Za-z_]\\w*)\"", "-g", "*.xml", UI),
  ...rg("-o", "-r", "$2\t$1", "CreateFrame\\(\"(\\w+)\",\\s*\"(\\w+)\"", "-g", "*.lua", UI),
]) {
  const [name, tag] = line.split("\t");
  if (!tagOf.has(name)) tagOf.set(name, tag);
}
const widgetOf = (tag = "Frame") =>
  widgets.has(tag) ? tag : /Button$/.test(tag) ? "Button" : /Model$/.test(tag) ? "Model" : /MessageFrame$/.test(tag) ? "MessageFrame" : "Frame";
const frames: string[] = [], typedFrames = { xml: 0, fallback: 0 };
for (const name of list(read(join(BIR, "Frames.lua")))) {
  if (!isIdent(name) || taken.has(name)) continue;
  taken.set(name, "value");
  typedFrames[tagOf.has(name) ? "xml" : "fallback"]++;
  frames.push(`declare const ${name}: ${widgetOf(tagOf.get(name))};`);
}
for (const name of list(read(join(BIR, "Mixins.lua")))) {
  if (!isIdent(name) || taken.has(name)) continue;
  taken.set(name, "value");
  frames.push(`declare const ${name}: Record<string, any>;`);
}

const templates = ["/** Virtual XML templates and their widget type, for CreateFrame and CreateTexture. */", "interface FrameTemplates {"];
for (const m of read(join(BIR, "Templates.lua")).matchAll(/^\t\["(.+?)"\] = \{type = "(\w+)"/gm)) templates.push(`  ${JSON.stringify(m[1])}: "${m[2]}";`);
templates.push("}", "type FrameTemplate = keyof FrameTemplates;");

// GlobalStrings (enUS). Values are localized, so the type is string; enUS text is the doc comment.
const strings: string[] = [];
for (const m of read(join(BIR, "GlobalStrings/enUS.lua")).matchAll(/^([A-Za-z_]\w*) = "(.*)";$/gm)) {
  if (!isIdent(m[1]) || taken.has(m[1])) continue;
  taken.set(m[1], "value");
  const text = m[2].length > 80 ? `${m[2].slice(0, 80)}…` : m[2];
  strings.push(`${jsdoc(text)} declare const ${m[1]}: string;`);
}

const files = { framexml, undocumented, frames, templates, strings };
for (const [name, lines] of Object.entries(files)) writeFileSync(join(gen, `${name}.d.ts`), lines.join("\n") + "\n");
const typed = [...anns.keys()].filter((n) => framexml.some((l) => l.includes(` ${n.split(".").at(-1)}(`))).length;
console.log(`framexml ${framexml.length - 1} lines (${typed} annotated), undocumented ${undocumented.length - 1}, frames ${typedFrames.xml} typed + ${typedFrames.fallback} as Frame, strings ${strings.length}, templates ${templates.length - 4}`);
console.log(`already documented ${documented}; skipped ${skipped.length} (conflict or bad name): ${skipped.slice(0, 12).join(" ")}`);
