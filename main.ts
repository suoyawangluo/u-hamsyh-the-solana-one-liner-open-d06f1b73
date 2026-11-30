import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Solana moves money the way email moves words — instantly, for pennies, to anyone on Earth, no bank in the middle.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${ENTRY.length} chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars`);
