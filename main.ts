import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our AI assistant now writes my status updates, attends my meetings, and got promoted before I did.";

// Gate guard: the sealed scorer requires 1-200 chars, one line, not blank.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("JOKE violates the 1-200 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
