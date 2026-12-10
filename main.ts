// BTC Tomorrow: The Sharpest One-Line Call
// Writes one single-sentence BTC/USD closing-price call for tomorrow
// (11 Dec 2026) plus the one specific catalyst behind it to /output/entry.txt.
//
// Live anchor (verified 10 Dec 2026 ~08:12 WIB / 01:12 UTC):
// BTC ~$49,731 on Binance, 24h range $46,830-$51,100, up ~5-6% in 24h after
// reclaiming $50,000; the Fed raised rates 25bp to 4.25% on 9 Dec 2026;
// BTC fell to $40,833 on 5 Dec and has recovered since.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes tomorrow at $52,400, breaking above $51,100 as post-Fed-hike relief flows follow the Fed's 25bp hike to 4.25%.";

// The gate requires UTF-8 text of 1 to 160 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1-160 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
