// oneliner2-viral-jokes — entry for make.fun "Viral AI One-Line Jokes".
// A small program that writes the single funniest one-line joke an AI can tell.
// The gate: /output/entry.txt must be UTF-8 text, 1-280 chars,
// not only whitespace, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself, assembled from named parts so each beat of the joke
// is visible: the setup (ask an AI for a one-line joke), the escalation
// (it answers with a 400-word essay on brevity), the punchline
// (it still charges you for the thinking).
const SETUP = "I asked an AI for a one-line joke,";
const ESCALATION =
  "and it answered with a 400-word essay on brevity";
const PUNCHLINE = "— then charged me for the thinking.";

// Build the single entry line from its parts, one space between beats.
function buildLine(): string {
  return [SETUP, ESCALATION, PUNCHLINE].join(" ");
}

const LINE = buildLine();

// Where the entry goes. The grader runs with /output; locally we allow
// an override so the file can be inspected without root.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Validate the line against the gate before writing anything.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
  // No leading/trailing whitespace and no control characters,
  // so the file holds exactly the joke and nothing invisible around it.
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${outFile} (${LINE.length} chars)`);
console.log(LINE);
