// Where the GPS Finally Gives Up — entry program.
//
// Writes the one line a navigation device says out loud at the moment
// it stops helping, to $MAKEFUN_OUTPUT_DIR/entry.txt. The output is
// fixed text: no clock, no randomness, no input, so every run produces
// the same bytes.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The device's own voice, at the moment it gives up on the driver.
const LINE =
  "Fine. Drive wherever you want. I'll just sit here, quietly judging your sense of direction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

// Write exactly the line, nothing else: no trailing newline, so the
// file holds only the spoken text.
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// The entry file should be world-readable for the grader. Any failure
// here must not undo the write above, so it is best-effort only.
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are not part of the entry text; leave the file as is.
}
