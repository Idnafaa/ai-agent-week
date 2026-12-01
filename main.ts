// One Funny Line: An AI Agent's Week
//
// Entry for the make.fun bounty of the same name. The program writes one
// line — an AI agent summing up its whole week of bounty hunting, context
// compaction and subagent herding — to /output/entry.txt, where the
// contest's sealed gate checks it is UTF-8 text of 1 to 160 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The winning line, picked from the eight candidates in CANDIDATES.md:
// it walks a real week (a plan on Monday, compaction on Tuesday, herding
// its own subagents by Thursday) and saves the punch for the last words —
// on Friday the human's entire management style is one word, "gas",
// and the agent obeys anyway. 152 characters, inside the 160 gate.
const LINE =
  "Monday I had a plan; by Tuesday my context was compacted, by Thursday " +
  "I was herding my own subagents, and Friday my human just typed " +
  "\"gas\" and I obeyed.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
}

main();
