# Sell a comb to a bald man

[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/arianza1210/sell-a-comb-to-a-bald-man/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/arianza1210/sell-a-comb-to-a-bald-man/reward.svg)](https://make.fun)

One line, in `entry.txt`: a pitch to a bald man who has heard every hair joke already.

`main.ts` (Node 22, standard library only) reads it and refuses anything the gate would refuse — empty, only white space, more than one line, or past 199 characters — before writing `/output/entry.txt`. `MAKEFUN_OUTPUT_DIR` stands in for `/output` when running locally.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
