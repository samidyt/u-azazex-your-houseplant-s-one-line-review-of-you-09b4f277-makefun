import { mkdirSync, writeFileSync } from "node:fs";
import { Buffer } from "node:buffer";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The houseplant's one-line review, exactly 133 characters, no trailing newline.
const REVIEW =
  "I photosynthesize overtime while my human waters on vibes, " +
  "spins me like a rotisserie, and calls my brown leaves 'patina'. " +
  "Two stars.";

function main(): void {
  const payload = Buffer.from(REVIEW, "utf8");
  if (payload.length !== 133) {
    throw new Error(`expected 133 bytes, got ${payload.length}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, payload);
}

main();
