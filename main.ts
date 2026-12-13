import { mkdirSync, writeFileSync } from "node:fs";

const OPENING = "Morning, love — it's 7:03, you're loved, you're late,";
const DETAIL = "and toothpaste is on your left cheek.";
const TWIST = "In that order.";

const line = [OPENING, DETAIL, TWIST].join(" ");

// Gate: UTF-8 single line, 1-140 characters, not only whitespace.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry must be 1-140 characters, got ${charCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
