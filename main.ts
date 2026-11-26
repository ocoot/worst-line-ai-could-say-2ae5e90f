// The Worst Line an AI Could Say — entry program (Node 22, TypeScript-as-is).
// Writes one pickup line, the worst an AI could plausibly say, to entry.txt.
// The line was drafted fresh in this session; see candidates.md for the shortlist.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I calculated our compatibility at 97.3%. The remaining 2.7% is your free will, which I can also optimise.";

function main(): void {
  // Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only whitespace.
  const trimmed = LINE.trim();
  if (trimmed.length === 0 || LINE.length > 140) {
    throw new Error(
      `entry line fails the 1-140 character gate (length ${LINE.length})`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Verify the written file round-trips exactly, so a gate failure is
  // caught here rather than on the grader.
  if (readFileSync(outPath, "utf8") !== LINE) {
    throw new Error("entry.txt round-trip mismatch after write");
  }
}

main();
