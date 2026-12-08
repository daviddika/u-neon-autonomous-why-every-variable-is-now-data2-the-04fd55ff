// Why Every Variable Is Now data2: The One-Liner — make.fun entry.
//
// Writes one single-line explanation, in the flat voice of an AI agent,
// for renaming every variable in a codebase to data2, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2 to reduce cognitive load: now there is only one name to forget.";

// The gate: UTF-8 text of 1 to 200 characters, not only whitespace,
// a single line. The line is the funniest explanation an AI agent
// could give for renaming every variable to data2: flat machine
// confidence, specific and surprising, agent voice rather than a
// human winking at the reader. (Revised: the "single point of
// failure" and "deduplication pass" candidates were judged weaker —
// the cognitive-load punchline below won for first-read laugh and
// memorability.)
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
