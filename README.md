# Fastest Top-10 Word Frequency Sprint in Node

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/kertsada-cyber-crime/word-frequency-top10-node/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/kertsada-cyber-crime/word-frequency-top10-node/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Finds the 10 most frequent lowercase words in a text, in Node 22, stdlib only.

## Technique

- Reads the whole input file at once with `readFileSync` (a word is never cut at a chunk boundary).
- Scans the buffer byte by byte (`97–122` = `a–z`); at each word boundary the word is materialised once with `buf.toString('ascii', s, e)` and counted in a `Map` — never a plain `{}` object, so the word `constructor` counts correctly.
- Sorts the distinct entries by count descending, then word ascending in byte order (plain `<`/`>` on ASCII strings), takes the first 10, and writes `<word> <count>` lines with `writeFileSync`.
- Reads `/input/<id>.in` (found by scanning the directory, never hardcoded) and writes `/output/<id>.out`; `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` are honoured for local grading.

## Test results

- Public examples, all byte-identical to the reference outputs: `ex1-brief`, `ex2-edges`, `ex3-few`, `p1-practice` (1.37 MB).
- Synthetic tests, all matching an independent Python reference: tie at 10th place (lexicographic order decides), word `constructor`, 3,000-letter words sharing a 2,999-letter prefix, counts > 65,535 (70,000), mixed CRLF/tab whitespace, no trailing LF, answer word near a 3 MiB offset, fewer than 10 distinct words, single line without LF.
- Timing: `p1-practice` (1.37 MB) runs in 219–248 ms wall including Node startup on this VM — well under the 1.5 s cap per test.
