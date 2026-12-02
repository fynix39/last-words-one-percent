import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Last words of a phone battery at 1% to its owner.
// Chosen from four candidates scored against the judge brief (late night
// comedy editor, dying-gadget speeches): the battery unplugged at 98% to
// "save the battery" beats the charger-in-the-bag confession (same score,
// longer at 75 chars), the faking-1% line (the eternal-1% observation is
// a touch less fresh) and the doomscroll drop (setup slightly heavier,
// blame-the-scroll premise more common) — it wins on a fresh premise,
// a first-read punch ("Look at us now"), and at 61 chars it stays well
// inside the 200-char cap.
const LAST_WORDS =
  "You unplugged me at 98 to 'save the battery'. Look at us now.";

// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only white space, and a single line.
const chars = [...LAST_WORDS];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`last words are ${chars.length} chars, gate requires 1-200`);
}
if (LAST_WORDS.trim().length === 0) {
  throw new Error("last words are whitespace-only");
}
if (LAST_WORDS.includes("\n") || LAST_WORDS.includes("\r")) {
  throw new Error("last words must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAST_WORDS, "utf8");

// Deterministic by construction: a fixed string, no input, no randomness,
// no network, no clock. Running it twice writes byte-identical output.

// Verify read-back: the file on disk must be byte-identical to the text
// we wrote, so a silent write failure can never pass as a valid entry.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LAST_WORDS) {
  throw new Error("read-back mismatch on /output/entry.txt");
}

console.log(`wrote ${chars.length} chars to /output/entry.txt`);
