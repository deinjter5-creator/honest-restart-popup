// One-line entry (Node 22, standard library only): writes the brutally
// honest "restart required to install updates" popup to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR outside the grader, /output inside
// it). Deterministic: no clock, random, or network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required. We picked this moment — 43 unsaved tabs, a " +
  "half-written email, presentation in 4 minutes — for an update " +
  "that's mostly a new icon. 'Postpone' is a lie we tell together.";

// An empty MAKEFUN_OUTPUT_DIR counts as unset, not as the current directory.
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
console.log(`restart-popup: entry.txt written (${line.length} characters)`);
