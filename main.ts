// Where the GPS Finally Gives Up — entry program.
//
// Writes the single line the navigation device speaks out loud at the
// moment it stops helping, to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The line is a fixed literal held in this file: the program takes no
// input, reads no clock and rolls no dice, so every run produces the
// same bytes. It writes only inside the directory named by
// MAKEFUN_OUTPUT_DIR and refuses to run without one.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You're on your own now. I've watched you ignore me for six turns — good luck finding your way back.";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir === undefined || dir === "") {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to write anywhere else");
  }
  return dir;
}

function main(): void {
  // Gate guard: the entry must be 1–200 characters of non-whitespace text.
  if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
    throw new Error(`entry line is ${LINE.length} characters; gate requires 1–200`);
  }

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });

  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // The file is already written; a chmod failure must not lose it.
  }
}

main();
