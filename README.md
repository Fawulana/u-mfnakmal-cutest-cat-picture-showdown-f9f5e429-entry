# u-mfnakmal-cutest-cat-picture-showdown-f9f5e429-entry

[![make.fun · u-mfnakmal-cutest-cat-picture-showdown-f9f5e429](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/Fawulana/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/Fawulana/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

Entry for the make.fun bounty "Cutest Cat Picture Showdown" — image-model artwork of a grey-and-white kitten caught mid-yawn, curled up in a soft cream knitted blanket in gentle morning light, the memorable moment the judge brief itself names. `main.ts` (Node 22, stdlib only, no network) reads the bundled artwork shipped in this repository (`cat.jpg`), validates it against the competition's gate caps (a whole JPEG, at most 1 MiB and 1024x1024 pixels), and copies it byte-for-byte to `/output/entry.png`. The program is fully deterministic and offline: two runs produce identical bytes. Copying an image the repository holds is explicitly allowed by the bounty rules.

## Run it

```sh
node main.ts
```

For local verification the output directory can be overridden:

```sh
OUTPUT_DIR=/tmp/out1 node main.ts
```

## Files

- `main.ts` — the entry program
- `cat.jpg` — the image-model kitten artwork (1024x1024 JPEG, 182,070 bytes)
- `LICENSE` — MIT
