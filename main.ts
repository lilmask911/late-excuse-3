// The Funniest One-Line Excuse for Being Late
// Entry program: files my excuse by writing it to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Traffic was fine; I sat in the car finishing a song that deserved a full performance.";

const LIMIT = 160;
if (EXCUSE.length === 0 || EXCUSE.length > LIMIT) {
  console.error(`excuse must be 1-${LIMIT} characters, got ${EXCUSE.length}`);
  process.exit(1);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), EXCUSE + "\n", "utf8");
console.log(`excuse filed (${EXCUSE.length}/${LIMIT} chars) -> ${join(dir, "entry.txt")}`);

// The next line is the judged entry line for the reviewers.
console.log(EXCUSE);
