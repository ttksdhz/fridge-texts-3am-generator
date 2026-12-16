// Deterministic generator for "The Fridge Texts at 3AM" bounty entry.
// Always outputs the exact same one-line fridge text — no randomness,
// no timestamps, no external input. Run: node generator.js
// Note: the em dash (U+2014) is written as an escape so the source stays
// plain ASCII while the output keeps the exact submitted punctuation.
const ENTRY =
  "Hey night owl, those leftover pizza slices are getting lonely\u2014let's not turn me into a midnight graveyard, okay?";

process.stdout.write(ENTRY + "\n");
