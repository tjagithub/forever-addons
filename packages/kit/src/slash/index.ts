type Command = (this: void, args: string) => void;

export interface SlashCommand {
  /** Handles "/alias name args"; name matching is case-insensitive. */
  on(name: string, fn: Command): SlashCommand;
  /** Handles input that matches no command, including a bare "/alias". */
  fallback(fn: Command): SlashCommand;
}

export function slash(id: string, ...aliases: string[]): SlashCommand {
  const commands: Partial<Record<string, Command>> = {};
  let otherwise: Command | undefined;
  for (let i = 0; i < aliases.length; i++) _G["SLASH_" + id + (i + 1)] = aliases[i];
  SlashCmdList[id] = (msg) => {
    const [name, rest] = string.match(msg, "^(%S*)%s*(.-)%s*$");
    const fn = commands[string.lower(name ?? "")];
    if (fn) fn(rest ?? "");
    else if (otherwise) otherwise(msg);
  };
  const cmd: SlashCommand = {
    on(name, fn) {
      commands[string.lower(name)] = fn;
      return cmd;
    },
    fallback(fn) {
      otherwise = fn;
      return cmd;
    },
  };
  return cmd;
}
