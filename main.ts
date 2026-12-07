import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

// The Friday Ship Lie-Off — one convincing lie, told to yourself at 4:59pm.
const LINE =
  "The PR sat in review all week, so shipping Friday isn't reckless — it's overdue. Monday me can deal with the fallout.";

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${LINE.length}`);
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
// Write exactly the line, no trailing newline, so the file is the entry.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote entry.txt (${LINE.length} chars) to ${outDir}`);
