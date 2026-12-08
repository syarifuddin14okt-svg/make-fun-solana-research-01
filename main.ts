// The Daily Solana Research Formula — make.fun entry
// Revision: gave every check a numeric tripwire (funding, volume, DEX swing)
// and a scoring rule so the digest says act or watch instead of narrating
// the market.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 600;

const ENTRY =
  "Solana loop, 07:00 WIB: (1) SOL price, volume, funding (Binance/Bybit); flag funding beyond +/-0.05% or volume 2x the 7-day median. (2) On-chain via Helius: active addresses, Jupiter/Raydium DEX volume, stablecoin flow; flag DEX volume +/-40% day-on-day. (3) Scan X/governance for validator, client, exploit news; verify exploits against two sources first. (4) Score: price+volume+on-chain agreeing = act, one alone = watch. (5) One Telegram digest: top 3 signals, thresholds crossed, invalidation; dedupe 6 hours unless severity rises. Quiet day: 'no signal' plus numbers, never filler.";

function assertEntry(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry.txt must not be blank");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry.txt is ${entry.length} characters, over the ${LIMIT} limit`);
  }
}

function main(): void {
  assertEntry(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY, "utf8");
  console.log(`entry.txt written to ${outputPath}: ${ENTRY.length}/${LIMIT} characters`);
}

main();
