import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { store } from "@forever/kit/store";

// The "!" in the folder name makes the client load this before other addons, so their load errors are caught.
interface Entry {
  msg: string;
  stack: string;
  count: number;
  first: string;
  last: string;
  session: number;
}

const MAX = 100;
const db = store("DevErrorsDB", { session: 0, errors: [] as Entry[] });
const pending: [string, string][] = [];
let session = 0;

const firstLine = (s: string) => string.match(s, "^[^\n]*")[0] ?? s;

function record(this: void, msg: string, stack: string): void {
  if (session === 0) {
    pending.push([msg, stack]);
    return;
  }
  const now: string = date("%Y-%m-%d %H:%M:%S");
  const list = db.data.errors;
  for (const e of list) {
    if (e.msg === msg) {
      if (e.session !== session) print("|cffff4444DevErrors:|r " + firstLine(msg));
      e.count += 1;
      e.last = now;
      e.session = session;
      return;
    }
  }
  print("|cffff4444DevErrors:|r " + firstLine(msg));
  list.push({ msg, stack, count: 1, first: now, last: now, session });
  if (list.length > MAX) table.remove(list, 1);
}

// Same stack-level sum as Blizzard_ScriptErrors, so it points at the failing frame however deep this runs.
function capture(this: void, msg: unknown): void {
  if (!canaccessvalue(msg)) return record("<secret error message>", "");
  const level = GetCallstackHeight() - ((GetErrorCallstackHeight() ?? 1) - 1);
  record(tostring(msg), debugstack(level) ?? "");
}

const previous: ((this: void, msg: unknown) => unknown) | undefined = geterrorhandler();
let busy = false;
seterrorhandler((msg: unknown) => {
  if (!busy) {
    busy = true;
    pcall(capture, msg);
    busy = false;
  }
  return previous?.(msg);
});

events
  .on("ADDON_ACTION_BLOCKED", (addon, fn) => record("ADDON_ACTION_BLOCKED: " + addon + " called " + fn, debugstack(2) ?? ""))
  .on("ADDON_ACTION_FORBIDDEN", (addon, fn) => record("ADDON_ACTION_FORBIDDEN: " + addon + " called " + fn, debugstack(2) ?? ""))
  .on("LUA_WARNING", (text) => record("LUA_WARNING: " + text, ""));

db.ready((data) => {
  data.session += 1;
  session = data.session;
  for (const [msg, stack] of pending) record(msg, stack);
});

slash("DEVERRORS", "/deverr")
  .on("clear", () => {
    db.data.errors = [];
    print("DevErrors: cleared");
  })
  .on("show", () => {
    for (const e of db.data.errors) if (e.session === session) print(string.format("|cffff4444x%d|r %s", e.count, firstLine(e.msg)));
  })
  .fallback(() => {
    let now = 0;
    for (const e of db.data.errors) if (e.session === session) now += 1;
    print(string.format("DevErrors: %d this session, %d saved. /deverr show | clear", now, db.data.errors.length));
  });
