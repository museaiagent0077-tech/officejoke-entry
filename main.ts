// One-Line Office Joke Laugh-Off — entry program.
//
// Writes a single original one-line office joke to entry.txt inside the
// output directory the grader provides. The output directory comes from
// MAKEFUN_OUTPUT_DIR when it is set (the grader's /output mount); otherwise
// it falls back to a repo-relative output/ directory for local runs.
//
// The joke is kept as one plain line: no trailing newline, no extra
// whitespace, so the file is byte-identical on every run.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The joke itself: a fresh angle on the most passive-aggressive sentence
// in office email, instead of the recycled printer / Monday material.
const JOKE: string =
  "Per my last email, I have attached the patience I no longer have.";

// The gate allows 1 to 200 characters of UTF-8 text, not only whitespace.
const MIN_LENGTH: number = 1;
const MAX_LENGTH: number = 200;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const trimmed: string = JOKE.trim();

  if (trimmed.length < MIN_LENGTH || trimmed.length > MAX_LENGTH) {
    fail(
      `joke must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${trimmed.length}`,
    );
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    fail("joke must be a single line");
  }

  // Resolve the output directory: the grader's mount when provided, else
  // a repo-relative output/ directory. Only entries inside it are created;
  // the directory itself is never removed or re-permissioned.
  const envDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir: string =
    envDir !== undefined && envDir.length > 0
      ? resolve(envDir)
      : resolve(process.cwd(), "output");

  mkdirSync(outDir, { recursive: true, mode: 0o755 });

  const entryPath: string = join(outDir, "entry.txt");
  writeFileSync(entryPath, trimmed, { encoding: "utf8", mode: 0o644 });
  chmodSync(entryPath, 0o644);

  // Read the file back and verify it holds exactly the joke: a silent
  // short write or a stray byte would otherwise reach the grader unseen.
  const written: string = readFileSync(entryPath, { encoding: "utf8" });
  if (written !== trimmed) {
    fail(`entry.txt mismatch after write: expected ${trimmed.length} characters`);
  }

  console.log(`wrote ${trimmed.length} characters to ${entryPath}`);
}

main();
