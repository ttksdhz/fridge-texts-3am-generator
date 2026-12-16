// Entry point (Node 22+) for "The Fridge Texts at 3AM" bounty entry.
// Reads the submission line from submission.txt (falling back to the
// embedded line), writes it to /output/entry.txt, and prints it.
// The entry must stay within the bounty limit of 1-160 characters.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const EMBEDDED_ENTRY: string =
  "Hey night owl, those leftover pizza slices are getting lonely\u2014let's not turn me into a midnight graveyard, okay?";

let entry: string;
try {
  entry = readFileSync(new URL("./submission.txt", import.meta.url), "utf8").trim();
  if (!entry) entry = EMBEDDED_ENTRY;
} catch {
  entry = EMBEDDED_ENTRY;
}

mkdirSync("/output", { recursive: true });
// Write the entry with a trailing newline so the file matches
// submission.txt byte-for-byte (the sentence itself has no newline).
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
