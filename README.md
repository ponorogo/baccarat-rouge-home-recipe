[![make.fun · u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/ponorogo/baccarat-rouge-home-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/ponorogo/baccarat-rouge-home-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

# Baccarat Rouge 540 — home recipe

A compact, original Baccarat Rouge 540-inspired home perfumery recipe: a 20g batch at 18% extrait strength, written to fit the bounty's 1–1000 character entry limit. The entry covers where to buy the materials, exact weights for every ingredient, how each material maps to the scent, mixing and maceration steps, application, storage, and safety.

`main.ts` holds the entry text, validates it deterministically (length, required ingredient and safety keywords, and the 3.60g + 16.40g = 20g / 18% arithmetic), and writes it to `entry.txt`.

## Run

Requires Node.js 22 (standard library only, no dependencies):

```sh
node main.ts
```

This writes `/output/entry.txt`. To write elsewhere, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
