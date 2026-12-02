import { readAdt, FULL } from "./adt";
import { readWdl, OUTER } from "./wdl";
for (const map of ["azeroth", "kalimdor"]) {
  const wdl = readWdl(`/Volumes/dock/repos/tools/tact-extract/maps/${map}/${map}.wdl`);
  let same = 0, tr = 0, n = 0, missing = 0, bad = 0, lo = Infinity, hi = -Infinity;
  for (const [i, w] of wdl) {
    const col = i % 64, row = Math.floor(i / 64);
    let a;
    try { a = readAdt(`/Volumes/dock/repos/tools/tact-extract/adt/world/maps/${map}/${map}_${col}_${row}.adt`); } catch { missing++; continue; }
    if (!a) { bad++; continue; }
    for (const v of a) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    for (let r = 0; r < OUTER; r++) for (let c = 0; c < OUTER; c++) {
      n++;
      same += Math.abs(a[r * 8 * FULL + c * 8] - w[r * OUTER + c]);
      tr += Math.abs(a[c * 8 * FULL + r * 8] - w[r * OUTER + c]);
    }
  }
  console.log(map, "tiles", wdl.size, "missing", missing, "bad", bad, "meanDiff", (same / n).toFixed(2), "transposed", (tr / n).toFixed(2), "range", lo.toFixed(0), hi.toFixed(0));
}
