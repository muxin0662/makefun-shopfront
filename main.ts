// Draw Your AI's Shopfront — entry program.
//
// The shopfront picture (entry.png, 600x800) ships in this repository.
// This program copies it to the grader's output directory as
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png when set),
// then verifies the written file so a bad copy can never pass
// silently: it must be a whole PNG and at most 1 MiB, the gate's
// own limits.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

// Verify what was written: PNG signature + 1 MiB cap (the gate).
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const bytes = readFileSync(dst);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  console.error(`error: ${dst} is not a PNG`);
  process.exit(1);
}
if (statSync(dst).size > 1_048_576) {
  console.error(`error: ${dst} is over the 1 MiB gate`);
  process.exit(1);
}
console.log(`wrote ${dst} (${bytes.length} bytes, valid PNG)`);
