let passed = 0;
let failed = 0;

export function test(name: string, fn: (this: void) => void): void {
  try {
    fn();
    passed++;
    io.write(`  ok    ${name}\n`);
  } catch (e) {
    failed++;
    io.write(`  FAIL  ${name}: ${tostring(e)}\n`);
  }
}

export function expect<T>(actual: T) {
  return {
    toBe(expected: T): void {
      if (actual !== expected) throw `expected ${tostring(expected)}, got ${tostring(actual)}`;
    },
    toBeTruthy(): void {
      if (!actual) throw `expected a truthy value, got ${tostring(actual)}`;
    },
  };
}

/** Prints the summary and exits non-zero when any test failed. */
export function finish(): void {
  io.write(`${passed} passed, ${failed} failed\n`);
  os.exit(failed > 0 ? 1 : 0);
}
