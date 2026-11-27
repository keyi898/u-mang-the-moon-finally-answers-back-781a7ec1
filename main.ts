// The Moon Finally Answers Back — entrypoint
// Writes the Moon's single-line comeback to /output/entry.txt.
// Deterministic, standard library only, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The Moon's answer to the wishes, howls and late-night promises.
const LINE =
  "4.5 billion years of wishes, howls and 2 a.m. promises, and not one of you asked how I'm doing.";

function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`gate: line must be 1-240 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line must not be whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
}

assertGate(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
