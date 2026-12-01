export type EventHandler<E extends WowEvent> = (this: void, ...payload: WowEventPayloads[E]) => void;
type AnyHandler = (this: void, ...args: any[]) => void;

export interface EventRegistry {
  /** Runs fn on every occurrence of event. */
  on<E extends WowEvent>(event: E, fn: EventHandler<E>): EventRegistry;
  /** Runs fn on the next occurrence only. */
  once<E extends WowEvent>(event: E, fn: EventHandler<E>): EventRegistry;
  off<E extends WowEvent>(event: E, fn: EventHandler<E>): EventRegistry;
  /** Unit-filtered event: the client only wakes this handler for the given unit(s). */
  unit<E extends WowEvent>(event: E, unit: string, fn: EventHandler<E>): EventRegistry;
}

// Handler lists are copy-on-write, so off() during dispatch cannot skip a handler.
const handlers: Partial<Record<string, AnyHandler[]>> = {};
const unitHandlers: Partial<Record<string, AnyHandler[]>> = {};
let driver: Frame | undefined;

// Hot path: a numeric for over a 1-based view beats ipairs and while loops in Lua 5.1.
function run(list: AnyHandler[] | undefined, ...args: any[]): void {
  if (!list) return;
  const raw = list as unknown as LuaTable<number, AnyHandler>;
  for (const i of $range(1, list.length)) raw.get(i)(...args);
}

function dispatch(this: void, _frame: Frame, event: string, ...args: any[]): void {
  run(handlers[event], ...args);
}

function plus(list: AnyHandler[], fn: AnyHandler): AnyHandler[] {
  const next: AnyHandler[] = [];
  for (let i = 0; i < list.length; i++) next[i] = list[i];
  next[list.length] = fn;
  return next;
}

function without(list: AnyHandler[], fn: AnyHandler): AnyHandler[] {
  const next: AnyHandler[] = [];
  for (const h of list) if (h !== fn) next.push(h);
  return next;
}

export const events: EventRegistry = {
  on(event, fn) {
    const list = handlers[event];
    if (list) {
      handlers[event] = plus(list, fn as AnyHandler);
      return events;
    }
    if (!driver) {
      driver = CreateFrame("Frame");
      driver.SetScript("OnEvent", dispatch);
    }
    handlers[event] = [fn as AnyHandler];
    driver.RegisterEvent(event);
    return events;
  },
  once(event, fn) {
    const wrapped: AnyHandler = (...args: any[]) => {
      events.off(event, wrapped);
      (fn as AnyHandler)(...args);
    };
    return events.on(event, wrapped);
  },
  off(event, fn) {
    const list = handlers[event];
    if (!list) return events;
    const next = without(list, fn as AnyHandler);
    handlers[event] = next.length > 0 ? next : undefined;
    if (next.length === 0) driver?.UnregisterEvent(event);
    return events;
  },
  unit(event, unit, fn) {
    const key = event + "\0" + unit;
    const list = unitHandlers[key];
    if (list) {
      unitHandlers[key] = plus(list, fn as AnyHandler);
      return events;
    }
    unitHandlers[key] = [fn as AnyHandler];
    const frame = CreateFrame("Frame");
    frame.SetScript("OnEvent", (_f: Frame, _e: string, ...args: any[]) => run(unitHandlers[key], ...args));
    frame.RegisterUnitEvent(event, unit);
    return events;
  },
};
