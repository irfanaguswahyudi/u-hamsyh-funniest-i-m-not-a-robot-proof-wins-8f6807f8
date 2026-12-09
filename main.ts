// Funniest "I'm Not a Robot" Proof Wins
// u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
//
// Writes one sentence — a proof of humanity built on an involuntary,
// embarrassing, specifically human bodily mishap — to entry.txt.
// Deterministic: no network, no input files, no randomness, no clock.
//
// Why this line works: the joke is a bot-proof alibi — a sneeze is an
// involuntary reflex no script can fake convincingly, one lopsided eyebrow
// is a visible, permanent consequence, and a wedding is the worst possible
// stage for it. The punchline lands on "looking unconvinced": the narrator
// did not choose the expression, the eyebrow did. Gate: 87 chars (1–250),
// 13 words (≤25), 1 sentence — verified in TEST_RESULTS.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I sneezed while trimming one eyebrow and spent my sister's wedding looking unconvinced.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
