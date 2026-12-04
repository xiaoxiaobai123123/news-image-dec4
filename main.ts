// News image entry: copies the bundled front page to the output directory.
// Deterministic: same input bytes produce the same output bytes every run.
// No network, no clock, no environment secrets.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

// Fail loudly instead of shipping a partial image if the source is missing.
const sourceSize = statSync(source).size;
if (sourceSize === 0 || sourceSize > 1048576) {
  throw new Error(`entry.png has unexpected size ${sourceSize}`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Verify the copy byte for byte so a truncated write is never silent.
if (!readFileSync(source).equals(readFileSync(target))) {
  throw new Error("copied entry.png does not match the bundled image");
}
