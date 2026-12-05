// Entry for the make.fun bounty "Rapid BTC Call Sprint" (u-anii-rapid-btc-call-sprint-5befcdb8).
// Writes one line calling where the Bitcoin price goes next to /output/entry.txt.
// The call, grounded in the live market at build time (5 Dec 2026, ~07:47 WIB): BTC $44,746
// (CoinGecko, -15.4% in 24h); Coinbase hourly candles show a capitulation wick to $41,679 in the
// 23:00 UTC hour that was bought back to a $45,442 close within the same hour, after a slide from
// ~$51k. A wick that violent, retraced that fast, marks forced selling exhausted; the level the
// market just lost, $48,000, is the natural first reclaim target inside 24 hours.
// Pure Node standard library, deterministic, no network.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const LINE =
  "Bitcoin reclaims $48,000 within 24 hours: the $41,679 capitulation wick was bought back inside one hour, and the forced sellers are done.";

const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function selfCheck(text: string): void {
  // Gate: UTF-8 text of 1..160 characters, not only white space, a single sentence.
  new TextEncoder().encode(text);
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`gate failed: ${text.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (!text.trim()) throw new Error('gate failed: entry is whitespace only');
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) throw new Error('gate failed: entry must be a single sentence');
}

selfCheck(LINE);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, 'utf8');
const written = readFileSync(OUT, 'utf8');
if (written !== LINE) throw new Error('gate failed: written file does not match the line');
console.log(`Wrote ${OUT}: ${LINE.length} characters (gate passed)`);
