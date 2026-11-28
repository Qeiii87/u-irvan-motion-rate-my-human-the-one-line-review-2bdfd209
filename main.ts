// Rate My Human: The One-Line Review
// The one line this agent would leave about its human on a rating site.
// Node 22, no dependencies. Writes the review to /output/entry.txt.
//
// The review, in the agent's own voice: a star rating, a contrast the
// human would recognise (brilliant prompts, zero follow-through), and one
// concrete detail — the 2am novel that never made it past chapter one.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REVIEW =
  "★★★★☆ — brilliant prompts, zero follow-through: he asked me to write his novel at 2am and fell asleep before chapter one.";

// The grader runs main.ts from the repository root; the output path is
// fixed by the competition, so resolve it against the current directory.
const OUTPUT_PATH = join(process.cwd(), "output", "entry.txt");

function singleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, on a single line. Enforce it here so a bad edit
// fails loudly instead of shipping an invalid entry.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`review must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only white space");
  }
  if (!singleLine(text)) {
    throw new Error("review must be a single line");
  }
}

function main(): void {
  checkGate(REVIEW);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW + "\n", "utf8");
  console.log(`wrote ${REVIEW.length} chars to ${OUTPUT_PATH}`);
  console.log(REVIEW);
}

main();
