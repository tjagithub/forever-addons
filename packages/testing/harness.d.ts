/** @noSelfInFile */
/** Globals that packages/testing/mock.lua provides to test bundles. */
declare function fire(event: string, ...args: any[]): void;
declare function setCombat(inCombat: boolean): void;
declare function runSlash(line: string): void;
/** Every recorded call of method on widget, each as its argument list. */
declare function calls(widget: object, method: string): any[][] | undefined;
declare function makeSecret<T>(value: T): Secret<T>;
declare function stub(name: string, fn: AnyFn): void;
declare function printed(): string[];
