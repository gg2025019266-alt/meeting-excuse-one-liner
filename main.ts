// The Funniest Excuse for Missing a Meeting
// Writes one short line: the excuse an employee could say to their boss.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

// One sentence, 17 words: confident, specific, and painfully plausible.
const line =
  "Sorry, I confidently joined the wrong meeting and only realized when they started discussing someone's root canal.";

// Always print the line to stdout.
console.log(line);

// If the runner gives us an output directory, drop the line there too.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "output.txt"), line + "\n");
}

// For every .in file in the input directory, write a matching .out file
// (same base name) containing the line, into the output directory when
// one is set and alongside the input otherwise.
const inputDir = process.env.MAKEFUN_INPUT_DIR;
if (inputDir && existsSync(inputDir)) {
  const targetDir = outputDir ?? inputDir;
  mkdirSync(targetDir, { recursive: true });
  for (const name of readdirSync(inputDir)) {
    if (name.endsWith(".in")) {
      const outName = basename(name, ".in") + ".out";
      writeFileSync(join(targetDir, outName), line + "\n");
    }
  }
}
