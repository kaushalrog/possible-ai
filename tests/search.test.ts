import { describe, expect, it } from "vitest";
import { possibilities } from "../src/data";
import { searchPossibilities } from "../src/lib/search";

describe("searchPossibilities", () => {
  it("ranks title matches before incidental description matches", () => {
    const results = searchPossibilities(possibilities, {
      query: "garden watering",
    });
    expect(results[0]?.item.id).toBe("garden-irrigation");
  });

  it("supports category and saved filters together", () => {
    const results = searchPossibilities(possibilities, {
      category: "Creative",
      savedOnly: true,
      savedIds: new Set(["audio-stem-lab", "garden-irrigation"]),
    });
    expect(results.map(({ item }) => item.id)).toEqual(["audio-stem-lab"]);
  });

  it("returns an explicit empty result for unknown terms", () => {
    expect(
      searchPossibilities(possibilities, { query: "quantum toaster repair" }),
    ).toEqual([]);
  });
});
