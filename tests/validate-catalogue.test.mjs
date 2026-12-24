import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("catalogue has the declared number of numbered cards", async () => {
  const catalogue = await readFile(
    new URL("../CATALOGUE.md", import.meta.url),
    "utf8",
  );
  const declared = Number(
    catalogue.match(/\*\*(\d+) curated possibilities\*\*/)?.[1],
  );
  const rows = catalogue
    .split("\n")
    .filter((line) => /^\|\s*\d+\s*\|/.test(line));
  assert.equal(rows.length, declared);
});

test("catalogue cards expose feasibility and build-time metadata", async () => {
  const catalogue = await readFile(
    new URL("../CATALOGUE.md", import.meta.url),
    "utf8",
  );
  const rows = catalogue
    .split("\n")
    .filter((line) => /^\|\s*\d+\s*\|/.test(line));
  for (const row of rows) {
    const columns = row.split("|").map((column) => column.trim());
    assert.ok(columns[3], `missing feasibility in ${row}`);
    assert.ok(columns[4], `missing build time in ${row}`);
  }
});
