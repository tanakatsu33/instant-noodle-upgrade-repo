import { mkdirSync, writeFileSync } from "node:fs";

// Keep phrase-boundary spaces explicit to preserve the exact entry bytes.
const entry =
  "Whisk a spoonful of miso butter into the broth: " +
  "the thin soup turns silky and deep, " +
  "clinging to every strand like ramen-ya tare, " +
  "rich enough to taste slow-simmered.";

function validateText(text: string): void {
  if (text.trim().length === 0) throw new Error("Entry must not be empty or whitespace-only.");
  if (/[\r\n\u2028\u2029]/u.test(text)) throw new Error("Entry must be a single line.");
  if (Array.from(text).length > 180) throw new Error("Entry must be at most 180 characters.");
}

validateText(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
