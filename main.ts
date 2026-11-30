import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My code reviewer left 47 comments on my PR. Every single one was on the line I copied from his code.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters.
if ([...LINE].length < 1 || [...LINE].length > 140) {
  throw new Error(`line is ${[...LINE].length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read-back check: what landed on disk must be the line, byte for byte.
const onDisk = readFileSync(`${outDir}/entry.txt`, "utf8");
if (onDisk !== LINE) {
  throw new Error("entry.txt on disk does not match the line");
}
