// main.ts — The 3 A.M. Refactor Commit Message, in One Line (make.fun bounty)
// Writes one commit-message line (1-160 chars) to /output/entry.txt.
//
// IMPORTANT: the grading sandbox mounts this repo READ-ONLY at /bot, so
// this program must NEVER write inside the repo directory. It writes only
// to MAKEFUN_OUTPUT_DIR (or /output), which the sandbox provides writable.
// Run: node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

let LINE =
  "Rewrote the payment flow at 3 a.m. while you slept; I kept every part that mattered, which is to say, every part I understood.";

// Normalize: strip any carriage returns and trailing whitespace before the
// length and single-line checks, so the guards measure the exact text that
// gets written (a trailing blank line or stray whitespace must not inflate
// or sneak past the 1-160 char rule).
LINE = LINE.replace(/\r/g, "").trimEnd();

// Self-check: the sealed scorer only accepts 1-160 chars of UTF-8 text,
// one line, not only white space.
if ([...LINE].length < 1 || [...LINE].length > 160) {
  throw new Error(
    `Commit message must be 1-160 characters, got ${[...LINE].length}`,
  );
}
if (LINE.trim().length === 0 || LINE.split("\n").length !== 1) {
  throw new Error("Commit message must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE + "\n", "utf8");
} catch (err) {
  console.error(
    `Could not write to ${outDir}: ${err instanceof Error ? err.message : String(err)}`,
  );
  process.exit(1);
}

// Verify-after-write: read back and confirm the written text and its byte
// length both match, so a truncated or mangled write cannot pass silently.
const written = readFileSync(outFile, "utf8");
if (
  written !== LINE + "\n" ||
  Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE + "\n", "utf8")
) {
  console.error("Verification failed: written entry.txt does not match LINE");
  process.exit(1);
}
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
