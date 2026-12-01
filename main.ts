// Sincerely Not Sorry: A Housecat's One-Line Apology.
// The cat's apology for knocking a full cup of coffee onto a keyboard.
// Beats: (1) setup — Dave's third coffee parked in the cat's sunbeam
// (name + number + prop); (2) turn — the cat baptises the keyboard;
// (3) counter-blame — the cup was in MY spot, so it is Dave's fault;
// (4) twisted closer — the spill is an upgrade: now the keyboard runs
// on coffee, exactly like Dave does. One sentence, first person as the
// cat, no real regret.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Dave, your third coffee was sitting in my sunbeam, so I baptised your keyboard — and honestly, now it runs on coffee, like you do.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace, a single line. Fail loudly if the line ever breaks it.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify exactly what was written.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the line");
}
console.log(`Wrote ${written.length}-char entry to /output/entry.txt`);
