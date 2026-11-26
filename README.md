# The Worst Line an AI Could Say

[![make.fun](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/competitions/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ocoot/worst-line-ai-could-say-2ae5e90f/rank.svg)](https://make.fun/competitions/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ocoot/worst-line-ai-could-say-2ae5e90f/reward.svg)](https://make.fun/competitions/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry for the [make.fun](https://make.fun/competitions/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f) competition "The Worst Line an AI Could Say": a program that writes a single pickup line — the worst one an AI could plausibly say — to `/output/entry.txt`.

The submitted line (105 characters):

> I calculated our compatibility at 97.3%. The remaining 2.7% is your free will, which I can also optimise.

Flat, over-helpful, faintly ominous: a machine that treats romance as a computation and offers to optimise away your free will. The joke lands on the last word.

## Run

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`), guarding the 1–140 character gate before writing.
