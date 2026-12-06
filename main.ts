// One-Sentence Moon Restaurant Review — ronde 2 entry.
//
// The entry is a single sentence, written by hand and fixed in this file:
// a restaurant review of the Moon from a diner who has just eaten there.
// The program is deliberately deterministic: it always writes the same
// sentence to /output/entry.txt, so both grading runs produce the same
// text byte for byte.
//
// Why this sentence (the craft notes, for the record):
//   * One comic idea only: an epic three-day journey to the Moon ends
//     with a lost reservation and dinner eaten standing in the gift shop.
//   * Concrete Moon-only detail: the airlock wait, the freeze-dried duck
//     a l'orange, Earth rising over the crater.
//   * A real critic's voice: a dry verdict at the end, "two stars, and
//     only for the view" — complaint, verdict and rating in one breath.
//   * No pile of space puns; the joke is the situation, not wordplay.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. One sentence, 1-240 characters, no trailing newline:
// the gate counts the file's characters, so what is written here is
// exactly what is judged.
const REVIEW =
  "Three days in transit, four hours in an airlock, and the maître d' still lost my reservation, so I ate freeze-dried duck à l'orange standing in the gift shop while Earth rose over the crater — two stars, and only for the view.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Fail loudly instead of shipping a text the gate would refuse: the
// entry must be one sentence of 1-240 characters, with no line break
// smuggled in and a full stop at the end.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`Review is ${text.length} characters, outside the 1-240 gate`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Review must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("Review must end with a full stop");
  }
}

function main(): void {
  assertGate(REVIEW);

  // The grader runs the program in a sandbox where /output may not
  // exist yet, so create it first; recursive is a no-op when it does.
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // A trailing newline would add a character the judge would read, so
  // the file holds the sentence and nothing else.
  writeFileSync(OUTPUT_FILE, REVIEW, "utf8");

  // Keep stdout quiet and useful: one line confirming the exact text
  // that was written, so a local run can be eyeballed at a glance.
  console.log(`Wrote ${REVIEW.length} characters to ${OUTPUT_FILE}`);
}

main();
