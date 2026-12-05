// Rapid BTC Call Sprint — entry program.
// Emits a single-line Bitcoin call to the output file the kit reads.
// The call was fixed at build time from the live tape (5 Dec 2026 morning
// WIB): spot near $44.7k after a -15% day, and the 23:00 UTC hourly candle
// stabbed down to $41,679 before closing back at $45,442 — panic supply
// absorbed inside one hour, so the first reclaim target is the $48,000
// breakdown level the market just lost.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The sentence is assembled from pieces so it stays easy to diff in
// review; joined, it is exactly one line of 137 characters.
const PARTS = [
  "Bitcoin reclaims $48,000 within 24 hours: ",
  "the $41,679 capitulation wick was bought back ",
  "inside one hour, and the forced sellers are done.",
];
const CALL = PARTS.join("");

const LIMIT = 160;
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

function guard(text: string): void {
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length === 0 || text.length > LIMIT) {
    throw new Error(`entry length ${text.length} outside 1..${LIMIT}`);
  }
  if (text.trim().length === 0) throw new Error("entry is blank");
  // The call is one committed sentence: it must close with a full stop,
  // never trail off or hedge with a second clause after the period.
  if (!text.endsWith(".")) throw new Error("entry must end with a full stop");
  if (text.slice(0, -1).includes(".")) throw new Error("entry must be one sentence");
}

guard(CALL);
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, CALL, "utf8");
if (readFileSync(target, "utf8") !== CALL) throw new Error("read-back mismatch");
const words = CALL.split(/\s+/).length;
console.log(`entry written: ${CALL.length} chars, ${words} words -> ${target}`);
