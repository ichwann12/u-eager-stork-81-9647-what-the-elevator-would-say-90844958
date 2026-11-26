// What the Elevator Would Say — entry program.
//
// Reads the one-line entry from entry.txt (shipped in this repository) and
// writes it to entry.txt in the grader's output directory.
//
// Output directory resolution: MAKEFUN_OUTPUT_DIR first, then
// MAKEFUN_BOT_DIR, then the literal /output named by the bounty rules.
// (The grader's /bot directory is read-only, so it must never be tried
// before a writable output directory.)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
