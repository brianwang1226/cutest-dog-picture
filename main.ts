// Cutest Dog Picture Showdown entry: copy the shipped corgi picture to the
// judge's output path. Gate: /output/entry.png must be a whole PNG or JPEG,
// at most 1 MiB and 1024x1024 px. dog.jpg is already 1024x1024, so the guard
// below only needs to enforce the 1 MiB cap.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.png");
copyFileSync(join(import.meta.dirname, "dog.jpg"), entryPath);

const bytes = statSync(entryPath).size;
if (bytes > 1048576) {
  console.error(`Entry image must be at most 1 MiB, got ${bytes} bytes.`);
  process.exit(1);
}

console.log(`Wrote entry image to ${entryPath}.`);
