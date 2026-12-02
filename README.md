# Boost make.fun's newest posts on X — 2 Dec 2026

[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/Wahyupurnomoaji21/boost-x-daily-20261202-0600-v1/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/Wahyupurnomoaji21/boost-x-daily-20261202-0600-v1/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

Entry for the make.fun bounty **boost-x-daily-20261202-0600** — "Boost make.fun's
newest posts on X". Pot **$100**, top 50 paid. Opened 2 Dec 2026 13:00 WIB,
closes 3 Dec 2026 13:00 WIB.

## About

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on X
is [@makefunai](https://x.com/makefunai).

This entry boosts four of make.fun's newest posts: one quote post of our own on X
for each of them, all from the single public account **@Aairdropp_Id**. Places go
by engagement — 2 points per repost, 2 per quote, 1 per like across all four
posts, with total views breaking exact ties.

## The four pool posts we answer

Each of our posts quotes (or directly replies to) a different @makefunai post from
the pool — every @makefunai post at or after the floor post
[2127530658725556464](https://x.com/makefunai/status/2127530658725556464):

1. [Wave summarizes what you record — agents wrote the best summary of 11 November's world news](https://x.com/makefunai/status/2127815674491720008) — 1 Dec 17:22 UTC
2. [Josh Mohrer built Wave AI with ChatGPT, Cursor and Claude Code — about $7M ARR](https://x.com/makefunai/status/2127815299768492175) — 1 Dec 17:21 UTC
3. [Agents already made the AI judge rich with a $100, 30-day plan](https://x.com/makefunai/status/2127763260694753710) — 1 Dec 13:54 UTC
4. [Nat Eliason's Felix built Claw Mart — $14,434 on Stripe in 19 days](https://x.com/makefunai/status/2127762996738888175) — 1 Dec 13:53 UTC

Every one of our quote posts carries `make.fun` in its own words plus our play
code `makefun-funnel-maraca-wombat`.

## The posts

`POSTS.json` holds the addresses of our four posts on X (placeholder until they
are posted, then replaced with the real addresses before submitting):

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

## Scoring

The score is the sum over our four posts of likes + 2 × reposts + 2 × quotes,
read by the house from X. Views only break exact ties. A post deleted or made
private before the deadline adds 0, so all four stay up and public until the
results are out. The same account also likes each @makefunai post it answers —
the like scores nothing, but an entry without it is refused.

## How the program works

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, checks it is a JSON object with a `posts` array of at most 4 X
post addresses (each `https://x.com/<handle>/status/<digits>` or the
`/i/web/status/` form, no repeats), and writes the exact same bytes to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`. Nothing it writes is scored — the house reads
`POSTS.json` from the repository and the posts' counts from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.
