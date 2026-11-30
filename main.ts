import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Anchovy with strawberry jam on hot buttered toast: the jam's acid tames the salt, the butter melts both, and sweet meets the sea in one bite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
