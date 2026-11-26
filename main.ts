import { mkdirSync, writeFileSync } from "node:fs";

// Final entry line — revised from the draft: tighter alien voice, a
// grievance worth one star, and a funnier turn into the food compliment.
const ENTRY =
  "One star: the gravity hurt my knees, the locals queue for fun, and the Wi-Fi password is a state secret — but the tacos made me forgive this planet for one more orbit.";

function validateEntry(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is whitespace-only");
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  // Exactly one sentence: a single terminal punctuation mark at the end,
  // and no sentence-ending punctuation mid-text.
  const body = text.trim();
  if (!/[.!?]$/.test(body)) throw new Error("entry must end with sentence punctuation");
  const inner = body.slice(0, -1);
  if (/[.!?]/.test(inner)) throw new Error("entry must be exactly one sentence");
}

validateEntry(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
