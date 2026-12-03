// The One-Line Laugh-Off — the bank congratulates me on saving money I never meant to save.
// Writes the entry text to /output/entry.txt. Deterministic: no input, no network.
//
// Choice: the joke turns on a congratulation that quietly accuses the speaker.
// A bank app praising me for saving $400 sounds like a win — until the punchline
// reframes it: I did not save anything, I was locked out of my own account for
// three weeks because I forgot the password. The twist lands in the last clause,
// flipping a small financial victory into a confession of everyday incompetence.
// Every word earns its place: "bank app" sets a modern, push-notification premise
// in two words, "congratulated me" sells the fake approval before the fall, the
// concrete "$400" makes the praise specific enough to believe, and "forgotten my
// password for three weeks" is the whole joke — no setup left over, nothing to trim.
// Fresh angle: not a "banks are greedy" gag and not a "passwords are hard" gag —
// the saving itself is the accident, and the bank is applauding the accident.
// Single line, no trailing newline in the entry file: the scorer counts
// the text as written.
//
// Gate: exactly 1 line, 104 characters (limit 1-200).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My bank app congratulated me on saving $400 this month — I'd just forgotten my password for three weeks.";

const MAX_CHARS = 200;
if (ENTRY.trim().length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY);

console.log(`wrote ${OUT_DIR}/entry.txt (${ENTRY.length} chars)`);
