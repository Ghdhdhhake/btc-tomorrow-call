// btc-tomorrow-call — BTC Tomorrow: The Sharpest One-Line Call
//
// A tiny Node program that emits this entry's single-sentence BTC close
// call for Dec 11. The call itself is a fixed, researched line: an exact
// closing price, the catalyst behind it, and the technical levels that
// frame the move — no hedging, no filler, one sentence.
//
// The harness runs this with node22 in a sandbox with no network and
// reads the result from <output dir>/entry.txt. The output directory
// comes from MAKEFUN_OUTPUT_DIR and defaults to /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: exact close, dated, with one named catalyst chain
// (post-Fed dip buying + spot ETF inflows) and two real levels
// (the $50,000 reclaim and the $40,833 low).
const CALL =
  "BTC closes Dec 11 at $52,850 — post-Fed dip buyers defend the $50,000 reclaim and spot ETF inflows extend the bounce off the $40,833 low.";

// The gate allows 1–160 characters of UTF-8 text. Refuse to emit
// anything outside that window rather than silently shipping a bad file.
// The line must also carry real content, not just whitespace, and the
// two levels it names ($50,000 and $40,833) are part of the call itself,
// so a length failure here means the thesis changed, not the formatting.
if (CALL.length < 1 || CALL.length > 160 || CALL.trim().length === 0) {
  throw new Error(`Entry line must be 1-160 non-blank characters, got ${CALL.length}`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, CALL, "utf8");
  console.log(`Wrote ${CALL.length}-character entry to ${target}`);
}

main();
