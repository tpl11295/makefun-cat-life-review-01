// Your Cat's One-Line Review of Your Life Choices
// Writes one line to /output/entry.txt: the review a cat would write
// about its human's life choices, in the cat's own voice.
// Gate verified locally: exactly 115 characters, one line, no trailing
// newline, within the 1-199 character limit.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I raised him from a boy who shared his chicken to a man who eats lunch at his desk. The decline is well documented.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
