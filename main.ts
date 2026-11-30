import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));

// Output contract: main.ts writes exactly ONE line to
// $MAKEFUN_OUTPUT_DIR/entry.txt — UTF-8, 1–280 chars, first person,
// in the washing machine's own voice. No trailing newline, so the
// file's byte length equals the line's character length.
const WASHING_MACHINE_LINE =
  "You load me lopsided at 3am and act shocked when I start thumping like a heartbeat — I'm not broken, I'm just trying to dance, and your jeans make a terrible partner.";

function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
writeEntry(outDir, WASHING_MACHINE_LINE);
