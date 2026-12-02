// Standup Alibi Sprint — writes one excuse for missing the morning standup
// to /output/entry.txt. Gate (RULES.txt): UTF-8 text, 1 to 180 characters,
// not only white space.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I missed standup because my calendar said 'standup' and my body heard 'lie down'.";

// Self-check gate, mirroring the sealed scorer.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} outside 1-180`);
}
if (!/\S/.test(ENTRY)) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify the written file round-trips byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match the checked entry");
}
console.log(ENTRY);
