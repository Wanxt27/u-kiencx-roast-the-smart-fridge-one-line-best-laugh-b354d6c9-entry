// Roast the Smart Fridge — make.fun entry.
// One fresh line roasting the smart fridge (and the doorbell it gossips
// to). Node 22, stdlib only. Writes the single line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My smart fridge updated overnight and now narrates my midnight snacking to the doorbell, which gossips to the neighbours before I have even swallowed.";

// The bounty gate: /output/entry.txt must hold exactly one line of
// 1-160 characters, UTF-8, not only whitespace.
function gate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry gate: ${text.length} characters, need 1-160`);
  }
  if (text !== text.trim() || text.includes("\n") || text.includes("\r")) {
    throw new Error("entry gate: stray whitespace or line break");
  }
}

gate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// Read the file back: the bytes on disk must be exactly the line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry gate: written file differs from the line");
}
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
