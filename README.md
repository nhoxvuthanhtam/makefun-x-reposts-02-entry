# makefun-x-reposts-02 entry

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/nhoxvuthanhtam/makefun-x-reposts-02-entry/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/nhoxvuthanhtam/makefun-x-reposts-02-entry/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

An entry for make.fun's bounty [Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02), entered by @thanh-tam-vu.

The entry is a post on X by 5 Phút Crypto (@5phutcrypto_), quoting one of @makefunai's newest posts, with make.fun and the entrant's play code in its own words. `POSTS.json` names the post:

- https://x.com/5phutcrypto_/status/2126257324063080815 — a quote of https://x.com/makefunai/status/2126108830463357090

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to the output directory, where the grader reads it.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Score for the bounty: 2 points for each repost and each quote, and 1 point for each like, summed over the posts named in `POSTS.json`.
