import { describe, expect, it } from "vitest";
import { possibilities } from "../src/data";
import { assessPossibility } from "../src/lib/feasibility";

const profile = {
  device: "MacBook Air",
  operatingSystem: "macOS",
  budget: "₹0 / free software only",
  offline: false,
};

describe("assessPossibility", () => {
  it("refuses a compatibility claim without a device profile", () => {
    const result = assessPossibility(possibilities[0], {
      ...profile,
      device: "",
      operatingSystem: "Not sure yet",
    });
    expect(result.verdict).toBe("INSUFFICIENT EVIDENCE");
    expect(result.missingChecks).toContain("Exact device model");
  });

  it("prefers conventional automation when the card says AI is unnecessary", () => {
    const result = assessPossibility(
      possibilities.find((item) => item.id === "ir-smart-home")!,
      profile,
    );
    expect(result.verdict).toBe("AUTOMATION IS BETTER");
  });

  it("reports a conflict when an offline preference meets a network requirement", () => {
    const result = assessPossibility(
      possibilities.find((item) => item.id === "ollama-home")!,
      { ...profile, offline: true },
    );
    expect(result.verdict).toBe("PARTIALLY FEASIBLE");
    expect(result.reasons[0]).toMatch(/offline preference/);
  });
});
