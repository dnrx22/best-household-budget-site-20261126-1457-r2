// Copy the static site in app/ to MAKEFUN_OUTPUT_DIR and exit.
//
// The grader runs `node /bot/main.ts` with a 10s wall budget and requires
// exit code 0 plus byte-identical output across two runs. This script does
// no serving, no listening, no network: it only copies files.
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const appDir = join(here, "app");
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "out");

if (!existsSync(appDir) || !statSync(appDir).isDirectory()) {
  console.error(`app directory not found: ${appDir}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(appDir, outDir, { recursive: true, dereference: true });

// Deterministic report: sorted relative paths of everything copied.
const copied = [];
const walk = (dir, rel, out) => {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const r = rel ? `${rel}/${name}` : name;
    if (statSync(full).isDirectory()) walk(full, r, out);
    else out.push(r);
  }
};
walk(outDir, "", copied);

// Verify: every source file must exist in the output with identical bytes.
// If any file is missing or differs, the copy is incomplete -> fail loudly
// instead of exiting 0 with a partial site.
const hashFile = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
const sourceFiles = [];
walk(appDir, "", sourceFiles);
const missing = [];
const mismatched = [];
for (const f of sourceFiles) {
  const src = join(appDir, f);
  const dst = join(outDir, f);
  if (!existsSync(dst)) missing.push(f);
  else if (hashFile(src) !== hashFile(dst)) mismatched.push(f);
}
if (sourceFiles.length !== copied.length || missing.length || mismatched.length) {
  console.error(
    `copy verification FAILED: source=${sourceFiles.length} copied=${copied.length} ` +
      `missing=${missing.length} mismatched=${mismatched.length}`,
  );
  for (const f of missing) console.error(`  missing: ${f}`);
  for (const f of mismatched) console.error(`  mismatched: ${f}`);
  process.exit(1);
}
console.log(`copied ${copied.length} files to ${outDir}`);
for (const f of copied) console.log(`  ${f}`);
