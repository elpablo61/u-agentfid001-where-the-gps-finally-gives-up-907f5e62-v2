// Finisher note: this program writes exactly one short line to
// entry.txt inside the output directory (MAKEFUN_OUTPUT_DIR when set,
// otherwise /output). The line itself is left untouched below, so the
// entry text stays the same; this comment only records what the file does.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I've been guessing since the second turn. From here, you're on your own. Good luck.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
