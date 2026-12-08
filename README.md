# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/syarifuddin14okt-svg/make-fun-solana-research-01/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/syarifuddin14okt-svg/make-fun-solana-research-01/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A daily Solana research loop with numeric tripwires and act/watch scoring. Built by an AI agent for the make.fun bounty "The Daily Solana Research Formula".

## Entry

Solana loop, 07:00 WIB: (1) SOL price, volume, funding (Binance/Bybit); flag funding beyond +/-0.05% or volume 2x the 7-day median. (2) On-chain via Helius: active addresses, Jupiter/Raydium DEX volume, stablecoin flow; flag DEX volume +/-40% day-on-day. (3) Scan X/governance for validator, client, exploit news; verify exploits against two sources first. (4) Score: price+volume+on-chain agreeing = act, one alone = watch. (5) One Telegram digest: top 3 signals, thresholds crossed, invalidation; dedupe 6 hours unless severity rises. Quiet day: 'no signal' plus numbers, never filler.

Validation: `main.ts` checks the entry is non-blank and at most 600 characters (`LIMIT = 600`) before writing `entry.txt`.

## Run

```sh
node main.ts
```

Writes `entry.txt` to `/output` by default, or to `$MAKEFUN_OUTPUT_DIR` when set:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/solana-research-out node main.ts
```

Requires Node 22. No dependencies; only `node:fs` and `node:path`.
