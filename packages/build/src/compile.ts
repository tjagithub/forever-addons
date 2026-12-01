import { mkdirSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import * as ts from "typescript";
import * as tstl from "typescript-to-lua";
import { repoRoot } from "./paths";
import { pruneModules, shakeTransformer, usedExports } from "./shake";

/** The addon file's varargs, visible to every bundled module as upvalues. */
const PROLOGUE = "local ADDON_NAME, ADDON_NS = ...\n";

export interface CompileResult {
  bytes: number;
  ms: number;
}

const host: ts.FormatDiagnosticsHost = {
  getCanonicalFileName: (f) => f,
  getCurrentDirectory: () => repoRoot,
  getNewLine: () => "\n",
};

export class BuildError extends Error {}

/** TSTL resolves tsconfig paths from the leaf config; TypeScript's own answer is the one to trust. */
const tsResolution: tstl.Plugin = {
  moduleResolution(specifier, requiringFile, options) {
    if (specifier.startsWith(".")) return undefined;
    return ts.resolveModuleName(specifier, requiringFile, options, ts.sys).resolvedModule?.resolvedFileName;
  },
};

function fail(diagnostics: readonly ts.Diagnostic[]): never {
  throw new BuildError(ts.formatDiagnosticsWithColorAndContext(diagnostics, host));
}

export async function compile(entryPath: string, outFile: string, tsconfig: string, shake = true): Promise<CompileResult> {
  const started = performance.now();
  const entry = realpathSync(entryPath);
  const parsed = tstl.parseConfigFileWithSystem(tsconfig);
  if (parsed.errors.length) fail(parsed.errors);
  const options: tstl.CompilerOptions = {
    ...parsed.options,
    noEmit: false,
    outDir: dirname(outFile),
    rootDir: repoRoot,
    luaBundle: basename(outFile),
    luaBundleEntry: entry,
  };
  const program = ts.createProgram([entry, ...parsed.fileNames.filter((f) => f.endsWith(".d.ts"))], options);
  const errors = ts.getPreEmitDiagnostics(program).filter((d) => d.category === ts.DiagnosticCategory.Error);
  if (errors.length) fail(errors);

  const before = shake ? [shakeTransformer(program, await usedExports(entry))] : [];
  let lua: string | undefined;
  const result = new tstl.Transpiler().emit({
    program,
    customTransformers: { before },
    plugins: [tsResolution, pruneModules(entry)],
    writeFile: (name, text) => {
      if (name.endsWith(".lua")) lua = text;
    },
  });
  const emitErrors = result.diagnostics.filter((d) => d.category === ts.DiagnosticCategory.Error);
  if (emitErrors.length) fail(emitErrors);
  if (lua === undefined) throw new BuildError(`TSTL emitted no bundle for ${entryPath}`);

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, PROLOGUE + lua);
  return { bytes: PROLOGUE.length + lua.length, ms: Math.round(performance.now() - started) };
}
