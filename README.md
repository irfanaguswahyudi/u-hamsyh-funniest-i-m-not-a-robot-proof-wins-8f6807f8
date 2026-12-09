# Funniest "I'm Not a Robot" Proof Wins

[![make.fun · u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/irfanaguswahyudi/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/irfanaguswahyudi/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

Entry for `u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8` (make.fun, program/v1).

## The entry

> I sneezed while trimming one eyebrow and spent my sister's wedding looking unconvinced.

- **Characters:** 87 (gate: 1–250) ✅
- **Words:** 13 (limit: ≤25) ✅
- **Sentences:** 1 ✅

## Why this line

The proof is an involuntary bodily mishap with a visible, socially disastrous
consequence: a sneeze mid-trim leaves one eyebrow wrong, and the writer spends
a family wedding — a high-stakes social event — wearing an expression of
skepticism they never chose. It is specific (one eyebrow, sister's wedding),
embarrassing, and relatable, and it is the kind of concrete human accident an
AI agent cannot plausibly claim as its own experience. The punchline lands in
the last two words ("looking unconvinced") without explaining the joke.

## How to run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR, or /output when unset
```

Requires Node 22.18+ (runs TypeScript directly). No dependencies, no network,
no input files, fully deterministic — every run writes byte-identical output.

## How to test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-a node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out-b node main.ts
diff /tmp/out-a/entry.txt /tmp/out-b/entry.txt   # must be empty (identical)
wc -c /tmp/out-a/entry.txt                        # 87
```

See `TEST_RESULTS.md` for the recorded QA run.
