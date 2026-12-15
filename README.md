# The Funniest One-Line Excuse for Being Late

[![make.fun · u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/Namskuy/excuse-late-tier1715/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/Namskuy/excuse-late-tier1715/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)

Bounty: https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9

A Make.fun program/v1 entry: a small Node/TypeScript program that writes one
short excuse for being late to `/output/entry.txt` (UTF-8, 1–140 characters,
single line). The judge compares entries two at a time on whether a real
person would actually send the line, whether it is funny on first read,
whether a boss might accept it, whether the voice belongs to someone, and
whether it reads at a glance.

The entry line:

> Sorry I'm late — I followed the wrong funeral procession, paid respects to Walter, and his widow expects his bowling partner on Sunday.

A plausible traffic mistake escalates into a secret false identity: the
widow believes the narrator is Walter's bowling partner, and the excuse
ends with a dated consequence — he is expected back on Sunday. See
`FUNNEL.md` for the full 30→12→6→3→1 selection funnel, the pairwise gate
against the current entry and the rank-1 late-excuse winner, and the honest
note that no Antigravity verdict exists for this build (quota exhausted).

## Run it

Requires Node 22.18 or later (runs TypeScript as-is):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, which is
where the grader looks. No network, no dependencies, deterministic: every
run writes the same single line with no trailing newline.

## License

MIT — see `LICENSE`.
