import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The pitch: one line, at most 199 characters, selling ice to a penguin.
// Angle: reframe the ice the penguin already stands on as a mere free
// sample, then sell this ice as a small-batch luxury good — status and
// a free first cube do the convincing, not a cold joke.
//
// Revision pass: the first draft opened with a question ("That ice under
// your feet? That's the free sample.") and closed abruptly on "First
// cube's free." Re-reading it, the statement form is tighter, "your
// igloo" sells to the penguin directly instead of "an igloo", and "the
// first cube is on me" is a warmer close that also spends the 199
// characters better (193 vs 186).
const LINE =
  "The ice under your feet is just the free sample. This is small-batch, glacier-aged, hand-chipped — the kind that turns your igloo into the colony's hottest address, and the first cube is on me.";

const OUT = "/output/entry.txt";
const MAX_CHARS = 199;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Write the line.
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back verification: the file must hold exactly this one line.
const readBack = readFileSync(OUT, "utf8");
if (readBack !== LINE) {
  fail("read-back mismatch: /output/entry.txt does not hold exactly the line");
}
if (readBack.length < 1 || readBack.length > MAX_CHARS) {
  fail(`length ${readBack.length} is outside 1–${MAX_CHARS} characters`);
}
if (readBack.includes("\n") || readBack.includes("\r")) {
  fail("entry must be a single line");
}
if (readBack.trim().length === 0) {
  fail("entry is only white space");
}

console.log(`ok: wrote ${readBack.length} characters to ${OUT}`);
console.log(readBack);
