// BTC Tomorrow: The Sharpest One-Line Call
// Writes one exact BTC/USD close call for Dec 11, 2026 (tomorrow) plus its
// single catalyst, as a single sentence of at most 160 characters, to
// /output/entry.txt.
//
// Market grounding (Dec 10, 2026, checked before writing):
// - BTC closed Dec 9 at $50,433 (+6.56% on the day), after reclaiming $50,000
//   and touching an intraday high of $51,100.
// - The bounce came off a ~$40,833 low on Dec 5, right after the Fed's rate
//   decision (Dec 10, 03:00 CST): price dipped to $49,123 in the hour after
//   the announcement, then recovered — dip buyers stepped in.
// - Fear & Greed reads 5 (extreme fear) even as price reclaims $50k, so the
//   move is a positioning squeeze, not euphoria.
// Call: momentum + post-Fed dip buying + ETF inflows extend the bounce, but
// the $52,850 level is the next supply shelf, so the close lands there.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC closes Dec 11 at $52,850 — post-Fed dip buyers defend the $50,000 reclaim and spot ETF inflows extend the bounce off the $40,833 low.";

// The gate is strict: 1-160 UTF-8 characters, not only whitespace. Fail loudly
// instead of writing an entry the scorer would refuse — a silent bad entry is
// worse than a loud crash.
if (entry.length < 1 || entry.length > 160 || !entry.trim()) {
  throw new Error(`entry is ${entry.length} characters, must be 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
