import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 140 characters: the pettiest thing software ever did.
// Revised: the hostage metaphor was fine, but the alignment-sheet twist is
// pettier — the printer could print, it just wouldn't print for me.
const line =
  "My printer refused a black-and-white page because cyan was empty, then printed a full-color alignment sheet to prove it still could.";

if (line.length < 1 || line.length > 140 || line.includes("\n") || !line.trim()) {
  throw new Error(`entry must be a single line of 1-140 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
