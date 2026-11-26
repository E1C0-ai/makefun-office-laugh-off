// One-Line Office Joke Laugh-Off — entry program.
// Writes one original one-line office joke to entry.txt.
// Deterministic: same input, same bytes, every run. Node stdlib only.
// The joke is written with no trailing newline: 104 characters, one line,
// UTF-8, inside the competition's 1-200 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I hot-desked so often this week that my own chair sent me a calendar invite to discuss our relationship.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
