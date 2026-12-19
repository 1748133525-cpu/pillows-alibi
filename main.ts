import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MIN_LENGTH = 1;
const MAX_LENGTH = 160;

const line =
  "I was under the head the whole time, Your Honor — if anyone slept on the job, it was literally me.";

// Count Unicode code points, not UTF-16 code units, so the limit is honest
// for characters like the em dash above.
const length = [...line].length;
if (length < MIN_LENGTH || length > MAX_LENGTH) {
  throw new Error(
    `Line must be ${MIN_LENGTH}-${MAX_LENGTH} characters; got ${length}.`,
  );
}
if (/[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error("Line must be a single line with no surrounding whitespace.");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, line + "\n", "utf8");

// Read back and verify what landed on disk is exactly the one line intended.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== line + "\n") {
  throw new Error(`Verification failed: ${OUTPUT_FILE} does not match the line.`);
}

console.log(line);
