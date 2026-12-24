import { readFile } from "node:fs/promises";

const catalogue = await readFile(
  new URL("../CATALOGUE.md", import.meta.url),
  "utf8",
);
const rows = catalogue
  .split("\n")
  .filter((line) => /^\|\s*\d+\s*\|/.test(line));
const declared = catalogue.match(/\*\*(\d+) curated possibilities\*\*/);
const expected = Number(declared?.[1]);

if (!Number.isInteger(expected) || rows.length !== expected) {
  throw new Error(
    `Catalogue count mismatch. Declared ${expected}, found ${rows.length}.`,
  );
}

const numbers = rows.map((line) => Number(line.split("|")[1].trim()));
const uniqueNumbers = new Set(numbers);
if (
  uniqueNumbers.size !== numbers.length ||
  numbers.some((number, index) => number !== index + 1)
) {
  throw new Error("Catalogue entries must be numbered consecutively from 1.");
}

console.log(`Catalogue valid: ${rows.length} numbered possibilities.`);
