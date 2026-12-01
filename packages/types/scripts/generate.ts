// Generates generated/*.d.ts from Blizzard_APIDocumentationGenerated via scripts/dump.lua.
import { readdirSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

type Field = { Name: string; Type: string; Nilable?: boolean; Default?: unknown; InnerType?: string; Mixin?: string;
  ConditionalSecret?: boolean; SecretValue?: boolean; NeverSecret?: boolean; StrideIndex?: number; EnumValue?: number; Value?: unknown; Documentation?: string[] };
type Fn = { Name: string; Arguments?: Field[]; Returns?: Field[]; Payload?: Field[]; LiteralName?: string; Documentation?: string[]; [k: string]: unknown };
type Table = { Name: string; Type: string; Fields?: Field[]; Arguments?: Field[]; Values?: Field[] };
type Doc = { Name: string; Type?: string; Namespace?: string; Functions?: Fn[]; Events?: Fn[]; Tables?: Table[] };

const root = join(import.meta.dir, "..");
const src = process.env.WOW_API_DOCS ?? `${process.env.HOME}/lib/Gethe/wow-ui-source@forever/Interface/AddOns/Blizzard_APIDocumentationGenerated`;
const json = join(tmpdir(), "forever-wowdocs.json"); // luajit writes, we read
const files = readdirSync(src).filter((f) => f.endsWith(".lua")).map((f) => join(src, f));
const dump = Bun.spawnSync(["luajit", join(root, "scripts/dump.lua"), json, ...files], { stderr: "inherit" });
if (dump.exitCode !== 0) throw new Error("dump.lua failed");
const docs: Doc[] = JSON.parse(readFileSync(json, "utf8"));

const WIDGETS: Record<string, [name: string, base?: string]> = {
  SimpleFrameScriptObjectAPI: ["FrameScriptObject"], SimpleObjectAPI: ["Object", "FrameScriptObject"],
  SimpleAnimatableObjectAPI: ["AnimatableObject", "Object"], SimpleScriptRegionAPI: ["ScriptRegion", "AnimatableObject"],
  SimpleScriptRegionResizingAPI: ["ScriptRegion"], SimpleRegionAPI: ["Region", "ScriptRegion"],
  SimpleTextureBaseAPI: ["TextureBase", "Region"], SimpleTextureAPI: ["Texture", "TextureBase"],
  SimpleMaskTextureAPI: ["MaskTexture", "TextureBase"], SimpleLineAPI: ["Line", "TextureBase"],
  SimpleFontStringAPI: ["FontString", "Region"], SimpleFontAPI: ["Font", "FrameScriptObject"],
  SimpleFrameAPI: ["Frame", "Region"], SimpleButtonAPI: ["Button", "Frame"], SimpleCheckboxAPI: ["CheckButton", "Button"],
  SimpleStatusBarAPI: ["StatusBar", "Frame"], SimpleEditBoxAPI: ["EditBox", "Frame"], SimpleSliderAPI: ["Slider", "Frame"],
  SimpleScrollFrameAPI: ["ScrollFrame", "Frame"], SimpleMessageFrameAPI: ["MessageFrame", "Frame"],
  SimpleHTMLAPI: ["SimpleHTML", "Frame"], SimpleColorSelectAPI: ["ColorSelect", "Frame"], SimpleModelAPI: ["Model", "Frame"],
  FrameAPICooldown: ["Cooldown", "Frame"], FrameAPITooltip: ["GameTooltip", "Frame"], MinimapFrameAPI: ["Minimap", "Frame"],
  SimpleAnimGroupAPI: ["AnimationGroup", "Object"], SimpleAnimAPI: ["Animation", "Object"],
  SimpleAnimAlphaAPI: ["Alpha", "Animation"], SimpleAnimScaleAPI: ["Scale", "Animation"],
  SimpleAnimTranslationAPI: ["Translation", "Animation"], SimpleAnimRotationAPI: ["Rotation", "Animation"],
  SimpleAnimFlipBookAPI: ["FlipBook", "Animation"], SimpleAnimPathAPI: ["Path", "Animation"],
  SimpleAnimVertexColorAPI: ["VertexColor", "Animation"], SimpleControlPointAPI: ["ControlPoint", "Object"],
  SimpleAnimTextureCoordTranslationAPI: ["TextureCoordTranslation", "Animation"],
};
const widgetName = (doc: Doc) => WIDGETS[doc.Name]?.[0] ?? doc.Name.replace(/^FrameAPI|^Simple/, "").replace(/API$/, "");

const enums = new Map<string, Field[]>(), structs = new Map<string, Field[]>(), callbacks = new Map<string, Field[]>();
const constants = new Map<string, Field[]>(), widgets = new Map<string, { base?: string; fns: Fn[] }>();
for (const doc of docs) {
  for (const t of doc.Tables ?? []) {
    if (t.Type === "Enumeration") enums.set(t.Name, t.Fields ?? []);
    else if (t.Type === "Structure") structs.set(t.Name, t.Fields ?? []);
    else if (t.Type === "CallbackType") callbacks.set(t.Name, t.Arguments ?? []);
    else if (t.Type === "Constants") constants.set(t.Name, t.Values ?? []);
  }
  if (doc.Type === "ScriptObject") {
    const name = widgetName(doc);
    const w = widgets.get(name) ?? { base: WIDGETS[doc.Name]?.[1], fns: [] };
    w.base ??= WIDGETS[doc.Name]?.[1];
    w.fns.push(...(doc.Functions ?? []));
    widgets.set(name, w);
  }
}

const core = readFileSync(join(root, "core.d.ts"), "utf8");
const coreTypes = new Set([...core.matchAll(/^type (\w+)/gm)].map((m) => m[1]));
const coreFns = new Set([...core.matchAll(/^declare function (\w+)/gm)].map((m) => m[1]));
const STRING = "HTMLTextType kstringLfgListApplicant cstring string WOWGUID UnitToken UnitTokenVariant UnitTokenPvPRestrictedForAddOns UnitTokenRestrictedForAddOns ClubId ClubStreamId ClubMemberOpaqueId textureKit textureAtlas stringView FileAsset mouseButton ScriptTypeName kstringClubMessage";
const NUMBER = "number luaIndex fileID BigUInteger BigInteger time_t Seconds SingleColorValue WOWMONEY normalizedValue FrameTime uiFontHeight uiUnit size VoiceChatID EncounterTimelineEventID UnitCastBarID SoundHandle";
const SCALAR: Record<string, string> = { bool: "boolean", any: "any", luaFunction: "AnyFn", LuaFunctionReference: "AnyFn",
  TextureAsset: "string | number", TextureAssetDisk: "string | number", uiAddon: "string | number", SpellIdentifier: "string | number", ItemInfo: "string | number" };
for (const s of STRING.split(" ")) SCALAR[s] = "string";
for (const n of NUMBER.split(" ")) SCALAR[n] = "number";

const unresolved = new Map<string, number>();
function resolve(type: string, inner?: string): string {
  if (type === "table") return inner ? `${wrapArr(resolve(inner))}[]` : "any";
  if (SCALAR[type]) return SCALAR[type];
  if (coreTypes.has(type)) return type;
  if (enums.has(type)) return `Enum.${type}`;
  if (structs.has(type) || callbacks.has(type)) return `WoW.${type}`;
  if (widgets.has(type)) return type;
  if (type.startsWith("Simple") && widgets.has(type.slice(6))) return type.slice(6);
  unresolved.set(type, (unresolved.get(type) ?? 0) + 1);
  return "any";
}
const wrapArr = (t: string) => (/[|&]/.test(t) ? `(${t})` : t);
const fieldType = (f: Field, secret = false) => {
  const t = f.Mixin ? "any" : resolve(f.Type, f.InnerType);
  return secret && !f.NeverSecret && t !== "any" ? `MaybeSecret<${t}>` : t;
};

const RESERVED = new Set("break case catch class const continue debugger default delete do else enum export extends false finally for function if import in instanceof new null return super switch this throw true try typeof var void while with yield let static implements interface package private protected public await arguments eval".split(" "));
const ident = (n: string, i: number) => { const s = n.replace(/\W/g, "_") || `arg${i}`; return RESERVED.has(s) || /^\d/.test(s) ? `${s}_` : s; };
const doc = (lines: string[] | undefined, extra: string[] = [], pad = "") => {
  const all = [...(lines ?? []), ...extra].map((l) => l.replace(/\*\//g, "* /")).filter(Boolean);
  return all.length ? `${pad}/** ${all.join(" ")} */\n` : "";
};
/** Addon code is tainted, so only these functions accept secret arguments from it. */
const taintedSecretsOk = (fn: Fn) => fn.SecretArguments === "AllowedWhenTainted";
const secretKeys = (o: Record<string, unknown>) => Object.keys(o).filter((k) => /^Secret(Returns|When|In|Payloads)/.test(k));

function params(args: Field[] = [], secretOk = false): string {
  const out: string[] = [];
  const firstStride = args.findIndex((a) => a.StrideIndex !== undefined);
  const list = firstStride >= 0 ? args.slice(0, firstStride) : args;
  list.forEach((a, i) => {
    const opt = a.Nilable || a.Default !== undefined;
    const trailingOpt = list.slice(i).every((b) => b.Nilable || b.Default !== undefined);
    const t = fieldType(a, secretOk);
    out.push(opt && trailingOpt ? `${ident(a.Name, i)}?: ${t}` : opt ? `${ident(a.Name, i)}: ${t} | undefined` : `${ident(a.Name, i)}: ${t}`);
  });
  if (firstStride >= 0) out.push("...rest: any[]");
  return out.join(", ");
}
function returns(fn: Fn): string {
  const secret = !fn.ReturnsNeverSecret && secretKeys(fn).length > 0;
  const rs = (fn.Returns ?? []).map((r) => {
    const t = fieldType(r, secret || !!r.ConditionalSecret || !!r.SecretValue);
    return r.Nilable || fn.MayReturnNothing ? `${t} | undefined` : t;
  });
  if (rs.length === 0) return "void";
  if (rs.length === 1) return rs[0];
  return `LuaMultiReturn<[${rs.join(", ")}]>`;
}
const fnDoc = (fn: Fn, pad: string) => doc(fn.Documentation, secretKeys(fn).length && !fn.ReturnsNeverSecret ? [`Secret: ${secretKeys(fn).join(", ")}.`] : [], pad);
const objKey = (n: string) => (/^[A-Za-z_$][\w$]*$/.test(n) ? n : JSON.stringify(n));

const out: Record<string, string[]> = { enums: [], structures: [], constants: [], api: ["/** @noSelfInFile */"], widgets: [], events: [] };
out.enums.push("declare namespace Enum {");
for (const [name, fields] of [...enums].sort()) {
  out.enums.push(`  const enum ${name} {`, ...fields.map((f) => `    ${objKey(f.Name)} = ${f.EnumValue ?? 0},`), "  }");
}
out.enums.push("}");
out.structures.push("declare namespace WoW {");
for (const [name, fields] of [...structs].sort()) {
  out.structures.push(`  interface ${name} {`);
  for (const f of fields) out.structures.push(doc(f.Documentation, [], "    ") + `    ${objKey(f.Name)}${f.Nilable ? "?" : ""}: ${fieldType(f, !!f.ConditionalSecret || !!f.SecretValue)};`);
  out.structures.push("  }");
}
for (const [name, args] of [...callbacks].sort()) out.structures.push(`  type ${name} = (this: void, ${params(args)}) => void;`);
out.structures.push("}");
out.constants.push("declare namespace Constants {");
for (const [name, values] of [...constants].sort())
  out.constants.push(`  const ${name}: {`, ...values.map((v) => `    readonly ${objKey(v.Name)}: ${resolve(v.Type)};`), "  };");
out.constants.push("}");

const globals: string[] = [], namespaces = new Map<string, string[]>();
for (const d of docs) {
  if (d.Type !== "System") continue;
  for (const fn of d.Functions ?? []) {
    const sig = `function ${fn.Name}(${params(fn.Arguments, taintedSecretsOk(fn))}): ${returns(fn)};`;
    if (d.Namespace) {
      const ns = namespaces.get(d.Namespace) ?? [];
      ns.push(fnDoc(fn, "  ") + `  ${sig}`);
      namespaces.set(d.Namespace, ns);
    } else if (!coreFns.has(fn.Name)) globals.push(fnDoc(fn, "") + `declare ${sig}`);
  }
}
out.api.push(...globals);
for (const [ns, fns] of [...namespaces].sort()) out.api.push(`declare namespace ${ns} {`, ...fns, "}");

for (const [name, w] of [...widgets].sort()) {
  out.widgets.push(`interface ${name}${w.base ? ` extends ${w.base}` : ""} {`);
  for (const fn of w.fns) out.widgets.push(fnDoc(fn, "  ") + `  ${fn.Name}(${params(fn.Arguments, taintedSecretsOk(fn))}): ${returns(fn)};`);
  out.widgets.push("}");
}

out.events.push("interface WowEventPayloads {");
const seen = new Set<string>();
for (const d of docs) for (const ev of d.Events ?? []) {
  const name = ev.LiteralName ?? ev.Name;
  if (seen.has(name)) continue;
  seen.add(name);
  const secret = secretKeys(ev).length > 0;
  const payload = (ev.Payload ?? []).map((p, i) => {
    const t = fieldType(p, secret || !!p.ConditionalSecret);
    return `${ident(p.Name, i)}: ${p.Nilable ? `${t} | undefined` : t}`;
  });
  out.events.push(doc(ev.Documentation, secret ? [`Secret: ${secretKeys(ev).join(", ")}.`] : [], "  ") + `  ${name}: [${payload.join(", ")}];`);
}
out.events.push("}", "type WowEvent = keyof WowEventPayloads;");

mkdirSync(join(root, "generated"), { recursive: true });
for (const [name, lines] of Object.entries(out)) writeFileSync(join(root, "generated", `${name}.d.ts`), lines.join("\n") + "\n");
const top = [...unresolved].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([t, n]) => `${t}(${n})`).join(" ");
console.log(`enums ${enums.size}, structures ${structs.size}, widgets ${widgets.size}, events ${seen.size}, functions ${globals.length + [...namespaces.values()].reduce((a, b) => a + b.length, 0)}`);
console.log(`unresolved -> any: ${unresolved.size} types; top: ${top}`);
