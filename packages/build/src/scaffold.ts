import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { repoRoot } from "./paths";

export function scaffold(name: string | undefined): boolean {
  if (!name || !/^[A-Z][A-Za-z0-9]+$/.test(name)) {
    console.error("usage: forever new <PascalCaseName>");
    return false;
  }
  const slug = name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  const dir = join(repoRoot, "addons", slug);
  if (existsSync(dir)) {
    console.error(`${dir} already exists`);
    return false;
  }
  mkdirSync(join(dir, "src"), { recursive: true });
  const pkg = {
    name: `@addons/${slug}`,
    version: "0.1.0",
    private: true,
    type: "module",
    dependencies: { "@forever/kit": "workspace:*" },
    wow: { name, title: name, notes: "", savedVariables: [`${name}DB`] },
  };
  writeFileSync(join(dir, "package.json"), JSON.stringify(pkg, null, 2) + "\n");
  writeFileSync(join(dir, "tsconfig.json"), JSON.stringify({ extends: "../../tsconfig.base.json", include: ["src", "../../packages/types/*.d.ts", "../../packages/types/generated"] }, null, 2) + "\n");
  writeFileSync(
    join(dir, "src/main.ts"),
    `import { events } from "@forever/kit/events";

events.once("PLAYER_LOGIN", () => print(ADDON_NAME + " loaded"));
`,
  );
  console.log(`created ${relative(repoRoot, dir)}; run bun install, then task build`);
  return true;
}
