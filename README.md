# THE WORLD IN ONE DAY — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/baburousaburo-a11y/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/baburousaburo-a11y/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A one-image front page summing up the world's news of Friday 27 November 2026, built for the [make.fun bounty](https://make.fun/bounty/news-image-20261127).

## The day in six stories

1. **Strait of Hormuz (lead)** — The strait stays shut as Trump sends another carrier; Pickaxe Mountain is named as a target if strikes resume, and tanker traffic runs at 3% of its pre-war level.
2. **Kuwait** — Two Italian technicians killed in a drone strike on a metal plant; Tehran floats a "false flag" claim.
3. **Gaza** — Hamas weighs its reply as Israeli strikes escalate; 10 killed in Gaza, including a deputy education minister.
4. **North Korea** — Kyiv says Pyongyang has suspended military aid to Moscow; Kim calls for wider tactical nuclear deployment.
5. **Europe** — Pablo Hernández de Cos is chosen as the next ECB president; EU budget talks stall over Ukraine aid.
6. **Congo** — Ebola cases pass 12,000 as fighting disrupts aid and drives responders to evacuate.

Also noted: 31 killed in a fuel-tanker blast near Cairo; a Thanksgiving blizzard cuts power on the US East Coast.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` byte-for-byte to the output directory. The image is a 1024×1024 JPEG, drawn from scratch with a Python/Pillow script kept outside this repository.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
