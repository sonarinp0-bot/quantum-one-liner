// quantum-one-liner-sprint — entry program (Node 22, standard library only).
//
// The entry is one line spoken by a quantum computer. This program writes
// exactly that line to the output directory as entry.txt, so the judge sees
// exactly the text in this repository. It does no network access and writes
// the same bytes on every run.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (Without MAKEFUN_OUTPUT_DIR it writes to /output, as in the grader.)

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I live in every possibility at once, and you still take the credit in exactly one of them.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Refuse to write anything outside it.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  console.error(`line is ${LINE.length} characters (gate is 1-280)`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("line must be exactly one line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Determinism guard: the line is a fixed constant, so a second run in a
// fresh sandbox writes exactly the same entry.txt bytes.
console.log(`wrote entry.txt (${LINE.length} characters) to ${outDir}`);
