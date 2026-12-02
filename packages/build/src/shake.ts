import { realpathSync } from "node:fs";
import { rolldown } from "rolldown";
import * as ts from "typescript";
import * as tstl from "typescript-to-lua";

/** Asks rolldown which exports of each module survive tree-shaking; the build itself stays typed. */
export async function usedExports(entry: string): Promise<Map<string, Set<string>>> {
  // Inlined constants drop out of renderedExports though the Lua build still imports them.
  const bundle = await rolldown({ input: entry, logLevel: "silent", optimization: { inlineConst: false } });
  const { output } = await bundle.generate({ format: "esm" });
  await bundle.close();
  const used = new Map<string, Set<string>>();
  for (const chunk of output) {
    if (chunk.type !== "chunk") continue;
    for (const [id, mod] of Object.entries(chunk.modules)) used.set(realpathSync(id), new Set(mod.renderedExports));
  }
  return used;
}

const isExported = (s: ts.Statement) => ts.canHaveModifiers(s) && !!ts.getModifiers(s)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
const isTypeOnly = (s: ts.Statement) =>
  ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s) || ts.isImportDeclaration(s) || ts.isModuleDeclaration(s) ||
  (ts.canHaveModifiers(s) && !!ts.getModifiers(s)?.some((m) => m.kind === ts.SyntaxKind.DeclareKeyword));

function isPure(e: ts.Expression | undefined, sf: ts.SourceFile): boolean {
  if (!e) return true;
  if (ts.isParenthesizedExpression(e) || ts.isAsExpression(e) || ts.isSatisfiesExpression(e) || ts.isNonNullExpression(e)) return isPure(e.expression, sf);
  if (ts.isArrowFunction(e) || ts.isFunctionExpression(e) || ts.isClassExpression(e) || ts.isIdentifier(e)) return true;
  if (ts.isLiteralExpression(e) || ts.isNoSubstitutionTemplateLiteral(e)) return true;
  if ([ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.NullKeyword].includes(e.kind)) return true;
  if (ts.isPrefixUnaryExpression(e)) return isPure(e.operand, sf);
  if (ts.isArrayLiteralExpression(e)) return e.elements.every((x) => isPure(x, sf));
  if (ts.isObjectLiteralExpression(e))
    return e.properties.every((p) => (ts.isPropertyAssignment(p) ? isPure(p.initializer, sf) : !ts.isSpreadAssignment(p)));
  if (ts.isCallExpression(e) || ts.isNewExpression(e))
    return /[#@]__PURE__/.test(sf.text.slice(e.getFullStart(), e.getStart(sf)));
  return false;
}

function declaredNames(s: ts.Statement): ts.Identifier[] | undefined {
  if ((ts.isFunctionDeclaration(s) || ts.isClassDeclaration(s)) && s.name) return [s.name];
  if (ts.isVariableStatement(s)) {
    const decls = s.declarationList.declarations;
    if (decls.every((d) => ts.isIdentifier(d.name) && isPure(d.initializer, s.getSourceFile())))
      return decls.map((d) => d.name as ts.Identifier);
  }
  return undefined;
}

/** Drops top-level declarations nothing live reaches: unused exports first, then what only they used. */
export function shakeTransformer(program: ts.Program, used: Map<string, Set<string>>): ts.TransformerFactory<ts.SourceFile> {
  const checker = program.getTypeChecker();
  return () => (sf) => {
    if (sf.isDeclarationFile) return sf;
    const kept = used.get(realpathSync(sf.fileName)) ?? new Set<string>();
    const stmts = sf.statements;
    const owner = new Map<ts.Symbol, number>();
    const live = new Set<number>();
    const queue: number[] = [];
    const mark = (i: number) => {
      if (!live.has(i)) live.add(i), queue.push(i);
    };
    stmts.forEach((s, i) => {
      if (isTypeOnly(s)) return;
      if (ts.isExportDeclaration(s) && s.moduleSpecifier && s.exportClause && ts.isNamedExports(s.exportClause)) {
        // Rolldown credits re-exported names to the defining module, not the barrel.
        const spec = (s.moduleSpecifier as ts.StringLiteral).text;
        const target = ts.resolveModuleName(spec, sf.fileName, program.getCompilerOptions(), ts.sys).resolvedModule?.resolvedFileName;
        const targetKept = (target && used.get(realpathSync(target))) || new Set<string>();
        if (s.exportClause.elements.some((e) => kept.has(e.name.text) || targetKept.has((e.propertyName ?? e.name).text))) mark(i);
        return;
      }
      const names = declaredNames(s);
      if (!names) return mark(i);
      for (const n of names) {
        const sym = checker.getSymbolAtLocation(n);
        if (sym) owner.set(sym, i);
      }
      if (isExported(s) && names.some((n) => kept.has(n.text))) mark(i);
    });
    const visit = (node: ts.Node): void => {
      if (ts.isIdentifier(node)) {
        const sym = ts.isShorthandPropertyAssignment(node.parent)
          ? checker.getShorthandAssignmentValueSymbol(node.parent)
          : checker.getSymbolAtLocation(node);
        const i = sym && owner.get(sym);
        if (i !== undefined) mark(i);
      }
      ts.forEachChild(node, visit);
    };
    while (queue.length) visit(stmts[queue.pop()!]);
    const keep = stmts.filter((s, i) => live.has(i) || (isTypeOnly(s) && !ts.isExportDeclaration(s)));
    return keep.length === stmts.length ? sf : ts.factory.updateSourceFile(sf, keep);
  };
}

const real = (f: string) => realpathSync(f);

/** TSTL plugin: keeps only Lua modules the entry reaches through require(), then verifies the bundle. */
export function pruneModules(entry: string): tstl.Plugin {
  return {
    // Requires still hold the TS import specifiers here, so resolve them the way TypeScript does.
    afterPrint(program, options, _host, files) {
      const byFile = new Map(files.map((f) => [real(f.fileName), f]));
      const reached = new Set<string>();
      const todo = [real(entry)];
      while (todo.length) {
        const file = todo.pop()!;
        const f = byFile.get(file);
        if (!f || reached.has(file)) continue;
        reached.add(file);
        for (const m of f.code.matchAll(/require\("([^"]+)"/g)) {
          const hit = ts.resolveModuleName(m[1], f.fileName, options, ts.sys).resolvedModule?.resolvedFileName;
          if (hit) todo.push(real(hit));
        }
      }
      for (let i = files.length - 1; i >= 0; i--) if (!reached.has(real(files[i].fileName))) files.splice(i, 1);
    },
    beforeEmit(_program, _options, _host, files) {
      const problems: ts.Diagnostic[] = [];
      for (const f of files) {
        const modules = new Set([...f.code.matchAll(/^\["([^"]+)"\] = function/gm)].map((m) => m[1]));
        for (const m of f.code.matchAll(/require\("([^"]+)"/g)) {
          if (modules.has(m[1])) continue;
          problems.push({ category: ts.DiagnosticCategory.Error, code: 9001, file: undefined, start: undefined, length: undefined,
            messageText: `bundle requires "${m[1]}" but does not contain it` });
        }
      }
      return problems;
    },
  };
}
