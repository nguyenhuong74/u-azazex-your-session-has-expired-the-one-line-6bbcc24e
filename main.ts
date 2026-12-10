// Your Session Has Expired: The One-Line Version That Hurts
// Writes one funny, painful rewrite of the expired-session notice
// to /output/entry.txt — exactly one line, at most 199 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your session has expired. Please log in again \u2014 your password still works, which is more than can be said for the last three hours of your life.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`Line must be 1-${MAX_CHARS} characters, got ${line.length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
}

function writeEntry(line: string): void {
  validate(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
}

function main(): void {
  writeEntry(LINE);
  console.log(`Wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
