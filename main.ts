import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I was promised 'regular watering,' which apparently means 'whenever you remember I exist,' so I staged a dignified swoon and let the cat take the blame.";

if (SENTENCE.length > 199) {
  throw new Error("sentence is over 199 chars");
}
if (SENTENCE.includes("\n")) {
  throw new Error("sentence contains a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n");
