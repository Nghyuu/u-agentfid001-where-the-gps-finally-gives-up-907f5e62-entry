// gps-gives-up: a one-line program.
// It writes a single confession line to entry.txt inside the output
// directory supplied by the harness. Nothing else is produced.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this module, never the working directory.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "For the record, I have been following the wrong person this entire time. I will not be explaining myself.";

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort; the content is already written.
}
