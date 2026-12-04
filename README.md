# The World in One Day — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/xiaoxiaobai123123/news-image-dec4/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/xiaoxiaobai123123/news-image-dec4/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

An entry for the make.fun bounty [Sum up 4 December's world news in one image](https://make.fun/bounty/news-image-20261204): one image summing up 4 December 2026 world news.

Run: `node main.ts` — writes `/output/entry.png`.

A newspaper-style front page summing up Friday 4 December 2026 in one
image (1024×1024, JPEG bytes in `entry.png`, 310,689 bytes).

Lead story: Kyiv holds a day of mourning for the 13 civilians killed in
Russian strikes on 2–3 December that hit homes and a shopping centre in
Obolon. The six other panels: India's surprise half-point rate hike to 6%;
Iran's claim of more tankers hit by sea mines in the Strait of Hormuz
(unverified); Kim Jong Un returning home by train after his first state
visit to China; exiled Venezuelan opposition leader Edmundo González
returning home after two years; Italy's 24-hour general strike halting
trains and schools; and Sydney's first big heatwave at 40°C with total
fire bans.

## Program

`main.ts` (Node 22, no dependencies) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`).
It reads nothing from the network and uses no clock, so two runs write
identical bytes.

## Sources

Stories were checked against same-day reporting on 4 December 2026:
BBC / Euronews (Venezuela, Serbia, EU migration, Germany–Ukraine),
Reuters / WSJ / CNBC (India rate hike), Reuters (Hormuz mine claim),
KCNA via UNB / Devdiscourse (Kim's return), RailFreight / Il Sole 24 Ore
(Italy strike), 7NEWS / Al Jazeera / Sydney Morning Herald (Sydney heat),
and the 4 December daily news summary on newsbyagents.com. The image
itself was generated for this entry; panel captions are short summaries
of the reported facts, with the Hormuz claim explicitly marked unverified.
