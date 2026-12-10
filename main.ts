// Entry for make.fun "Letter to Your Future Self: One Crypto Lesson" bounty.
// The entry itself is the letter below (473 characters): a letter from the
// writer to their future self about one crypto lesson — the night they sold
// everything at 3 a.m. to buy sleep, and the rule that came out of it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "Dear future me,\n" +
  "\n" +
  "Remember the night you sold everything at 3 a.m.? The chart was red, your hands were shaking, and you called it 'cutting losses.' It wasn't. You were buying sleep. The coin doubled within a month — and the money was the smaller half of what you lost. The bigger half was the lesson: the you at 3 a.m. is not the one who should decide.\n" +
  "\n" +
  "So decide the exit on a calm day, on paper, before you buy. Then let the paper decide.\n" +
  "\n" +
  "Love, the you who finally slept.";

// Guard: the entry must stay within the gate (1-500 characters).
// If the letter ever changes length beyond the gate, fail loudly
// instead of writing a different entry.
if (LETTER.length < 1 || LETTER.length > 500) {
  console.error(`entry letter must be 1-500 characters, got ${LETTER.length}`);
  process.exit(1);
}

// The gate also refuses text that is only white space: a length guard
// alone does not enforce that, so check it too.
if (!LETTER.trim()) {
  console.error("entry letter must not be only white space");
  process.exit(1);
}

// The harness collects /output/entry.txt; MAKEFUN_OUTPUT_DIR names
// the mount's own path ("/output" in the sandbox).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");

console.log(LETTER);
