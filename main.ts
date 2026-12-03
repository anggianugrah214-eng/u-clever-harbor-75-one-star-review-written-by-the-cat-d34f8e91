import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat, of its owner's work-from-home setup.
// ~20 words, well inside the 1-130 character gate. The joke: the cat's chair
// was stolen by a laptop, the cat is ignored on every video call, and the owner
// is somehow baffled by the cat's revenge — eating the (computer) mouse. Twice.
const REVIEW =
  "One star. He stole my chair for a laptop, ignores me on every video call, and wonders why I ate his mouse. Twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
