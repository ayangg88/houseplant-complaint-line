// The Houseplant's Complaint, One Line — make.fun entry.
// Writes the plant's single text message to /output/entry.txt.
// Deterministic: no input, no network, no randomness — the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have been standing here a week, slowly turning into the potpourri you bought me to replace.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
