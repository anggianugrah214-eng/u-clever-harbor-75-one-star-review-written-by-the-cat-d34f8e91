import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat, of its owner's work-from-home setup.
// ~20 words, well inside the 1-130 character gate. The joke: the cat's chair
// was stolen by a laptop, the cat is ignored on video calls, and the cat's
// revenge is eating the (computer) mouse. Twice.
const REVIEW =
  "One star. He works from home, ignores me on video calls, and stole my chair for a laptop. I ate his mouse. Twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
