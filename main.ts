// The Houseplant's Complaint, One Line — make.fun entry.
//
// A thirsty houseplant texts its owner after a week without water.
// This program is deterministic: no input, no network, no randomness.
// It writes the plant's single line to /output/entry.txt and refuses
// to write anything that would fail the gate (1-140 chars, at most
// 20 words, one line, not only whitespace).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line, chosen by blind pairwise votes against 15 other drafts:
// the plant is not begging — it is already becoming potpourri, the
// dried decoration its owner bought to replace it.
const LINE =
  "I have been standing here a week, slowly turning into the potpourri you bought me to replace.";

function checkGate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} chars, gate needs 1-140`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`entry is ${words} words, gate needs at most 20`);
  }
}

checkGate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// Read it back: the graded artifact must be byte-for-byte the line.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
