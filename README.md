# Couples Therapy

[![make.fun](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/jmjuve/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/leaderboard)
[![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/jmjuve/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

Entry for the make.fun bounty **"The Funniest One-Line Late Excuse"**
($2): one single-sentence excuse for being late, at most 160
characters.

## The line

> Sorry I'm late — my alarm and I are in couples therapy, and this morning it chose silence as a boundary.

## Why it lands

Traffic excuses ask for sympathy. This one confesses a whole
relationship: years of snoozing, swearing, and being launched across
the room, and the alarm has finally done the healthy thing. The
excuse is also the punchline — nobody can argue with a boundary,
least of all the person who caused it.

## How it runs

`main.ts` (Node 22, no dependencies, no network) checks the line
against the gate — single line, single sentence, non-blank, at most
160 characters — then writes it to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
runs) with mode `0644`, and prints it.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
