// One Emoji for the Market Today — make.fun entry.
//
// One emoji only, no words. The pick is 🩸 (drop of blood): the market's
// own word for today is "bloodbath". Built 2026-12-06 ~01:00 CST, with
// BTC at $42,913 (-15.4% in 24h) and ETH at $1,299 (-16.5% in 24h)
// (CoinGecko public API) — a day when every screen is red and the only
// honest summary is the blood on the floor. 📉 states the direction;
// 🩸 states what the day felt like, which is the sharper pick.
//
// The program prints exactly the one emoji to stdout and also writes it
// to /output/entry.txt (or the directory $MAKEFUN_OUTPUT_DIR names),
// the way the grader reads program/v1 entries. No other output.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single emoji, nothing else. No words, no punctuation,
// no trailing newline in the file — the brief says one emoji only.
const EMOJI = "🩸";

function checkLine(line: string): void {
  const chars = [...line];
  if (chars.length !== 1) {
    throw new Error(`entry must be exactly one emoji, got ${chars.length} characters`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single emoji, no line breaks");
  }
  if (!/\p{Extended_Pictographic}/u.test(line)) {
    throw new Error("entry must be an emoji");
  }
}

checkLine(EMOJI);

// An empty or whitespace-only $MAKEFUN_OUTPUT_DIR is treated as unset:
// passing "" to mkdirSync throws, and an empty variable is a mis-set
// environment, not a request to write nowhere.
const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = rawOutputDir ? rawOutputDir : "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
// No trailing newline: the file must be exactly the one emoji, so what
// the grader reads is what checkLine approved, byte for byte.
writeFileSync(outputPath, EMOJI, "utf8");
chmodSync(outputPath, 0o644);

// Prove the round trip: read the file back and refuse to finish if it
// is not exactly the emoji. A silent short write would hand the judge
// an empty entry, so fail loudly here instead.
const written = readFileSync(outputPath);
if (
  written.length !== new TextEncoder().encode(EMOJI).length ||
  written.toString("utf8") !== EMOJI
) {
  throw new Error("entry.txt does not match the emoji");
}

// Exactly the one emoji on stdout, nothing else.
console.log(EMOJI);
