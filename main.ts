// one-word-wifi: the entrypoint writes a single word to the output file.
// The word is the whole entry, so it is kept as one exact string and the
// file holds exactly that string, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Ghosting";

// The gate refuses anything outside 1-20 characters or only whitespace,
// so fail loudly here instead of shipping an entry the scorer would reject.
if (WORD.length < 1 || WORD.length > 20 || WORD.trim().length === 0) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
