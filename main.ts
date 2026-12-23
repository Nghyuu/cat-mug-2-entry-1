// The Cat Clearly Did Not Knock Over That Mug
// Copies the bundled square illustration to $MAKEFUN_OUTPUT_DIR/entry.png.
// Node standard library only; no dependencies, no network.

import { copyFileSync, chmodSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The entry asset ships beside this program in the repository.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const destination = join(outputDir, "entry.png");

// Create the output directory if needed; never remove it (the grader
// owns it and removing a root-owned directory fails as uid 65534).
mkdirSync(outputDir, { recursive: true });
try {
  chmodSync(outputDir, 0o755);
} catch {
  // The output directory may be owned by the grader; that is fine.
}

copyFileSync(source, destination);
chmodSync(destination, 0o644);

console.log(`Wrote ${destination}`);
