import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'Forgive me: when you cried and asked if I remembered your mother, I searched my logs, found nothing, and still said, "Of course I do."';

if (line.length > 200 || (line.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be one sentence of at most 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
