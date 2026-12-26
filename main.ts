import { mkdirSync, writeFileSync } from "node:fs";

// Polite note, sharp sting: two drops rebranded as a menu item nobody ordered.
const line =
  "Dear colleague: thanks for two drops — homeopathic coffee wasn't on today's menu. Refill the pot you almost finished.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
