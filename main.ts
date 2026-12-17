// delete-prod-say-please-entry — one polite line, left at the front desk
// after production was deleted by mistake. Plain JavaScript in a .ts file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear team, please forgive me: I deleted production, entirely my fault. " +
  "I've left a mint on your pillow, I'll stay at the desk all night " +
  "rebuilding it room by room — and please, no need to tip.";

function main() {
  const line = LINE.trim();
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error("entry line must be 1-200 characters, got " + chars);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }
  process.umask(0o022);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(line);
}

main();
