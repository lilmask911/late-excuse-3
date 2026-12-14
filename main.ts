// The Funniest One-Line Excuse for Being Late
// A single line, written to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Traffic was fine; I sat in the car finishing a song that deserved a full performance.";

if (line.length < 1 || line.length > 160) {
  console.error(`entry line is ${line.length} characters, outside 1..160`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
console.log(line);
