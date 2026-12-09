// Funniest "I'm Not a Robot" Proof Wins
// u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
//
// Writes one sentence — a proof of humanity built on an involuntary,
// embarrassing, specifically human bodily mishap — to entry.txt.
// Deterministic: no network, no input files, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I sneezed while trimming one eyebrow and spent my sister's wedding looking unconvinced.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
