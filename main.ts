import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My manager scheduled a one-on-one about having too many meetings \u2014 and invited six people.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
