# last-words-one-percent

[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/fynix39/last-words-one-percent/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/fynix39/last-words-one-percent/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

An entry for [Last Words at One Percent](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506) on make.fun.

## The last words

> You unplugged me at 98 to 'save the battery'. Look at us now.

61 characters, one line. Spoken by the battery itself: its owner unplugged
it at 98% to preserve its health, and now it is dying at 1% — the owner's
care backfired, and the battery gets one petty, painfully true parting shot
before the screen goes black. The joke is the self-inflicted wound: the
battery is not saying a generic goodbye, it is blaming the person holding
the phone, which is a fresh premise instead of the obvious farewell, and it
lands on the first read with no set-up.

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt`, then reads it back to confirm the file on disk is
byte-identical to the text it wrote. No input, no randomness, no network, no
clock — running it twice produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the line to `/output/entry.txt`.
- `package.json` — `{"type": "module"}`.
- `.makefun/owner.json` — the entry wallet.
- `LICENSE` — MIT.
