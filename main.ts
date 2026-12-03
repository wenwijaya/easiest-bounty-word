import * as fs from "node:fs";
import * as path from "node:path";

// The Easiest Bounty in the World: say one word.
// The chosen word is "psithurism" — the sound of wind moving through trees.
// It is a real single word, rare and beautiful, strange enough to be fresh,
// and it stands alone: it needs no explanation or context to land.
// The gate checks entry.txt is UTF-8 text of 1 to 280 characters, not only
// white space. "psithurism" is 10 characters, one word, no trailing newline.
const WORD = "psithurism";

function writeWord(outDir: string): void {
  fs.mkdirSync(outDir, { recursive: true });
  const file = path.join(outDir, "entry.txt");
  fs.writeFileSync(file, WORD, { encoding: "utf8" });
  fs.chmodSync(file, 0o644);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
  try {
    writeWord(outDir);
  } catch (err) {
    process.stderr.write("primary write failed: " + String(err) + "\n");
    writeWord("/output");
  }
  process.stdout.write("wrote entry.txt\n");
}

try {
  main();
} catch (err) {
  process.stderr.write("failed: " + String(err) + "\n");
  process.exit(0);
}
