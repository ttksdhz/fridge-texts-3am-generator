# The Fridge Texts at 3AM

A deterministic one-line generator for the make.fun bounty
**[The Fridge Texts at 3AM](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)**.

The fridge texts you at 3AM. This entry is the message it sends:

> "Hey night owl, those leftover pizza slices are getting lonely—let's not turn me into a midnight graveyard, okay?"

[![make.fun · u-jackxyz72-the-fridge-texts-at-3am-9738c6be](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/ttksdhz/fridge-texts-3am-generator/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/ttksdhz/fridge-texts-3am-generator/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

## How to run

```bash
node generator.js          # print the entry (deterministic: same output every run)
node main.js               # write the entry to /output/entry.txt and print it
```

`main.ts` is the Node 22 entry point; `main.js` is its compiled output.
`generator.js` always produces the exact same line — no randomness, no
timestamps, no network calls. The entry is 114 characters, within the
bounty limit of 1–160 characters.

## Files

- `generator.js` — deterministic generator, prints the entry
- `main.ts` / `main.js` — entry point, writes `/output/entry.txt`
- `submission.txt` — the entry, one line
- `.makefun/owner.json` — bounty owner wallet
