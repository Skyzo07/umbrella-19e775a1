import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I didn't quit in the storm, I unionized: one rib was on overtime, three were bent from the car door, and management kept lending me to strangers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
