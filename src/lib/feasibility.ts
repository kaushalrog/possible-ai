import type { Possibility } from "../data";

export type FeasibilityVerdict =
  | "FEASIBLE"
  | "AI-ASSISTED"
  | "AUTOMATION IS BETTER"
  | "PARTIALLY FEASIBLE"
  | "INSUFFICIENT EVIDENCE";

export interface DeviceProfile {
  device: string;
  operatingSystem: string;
  budget: string;
  offline: boolean;
}

export interface FeasibilityAssessment {
  verdict: FeasibilityVerdict;
  confidence: "high" | "medium" | "low";
  summary: string;
  reasons: string[];
  missingChecks: string[];
}

const profileIsEmpty = (profile: DeviceProfile) =>
  profile.device.trim().length === 0 &&
  profile.operatingSystem === "Not sure yet";

/** A deliberately small, explainable first pass. Unknown inputs never become a compatibility claim. */
export function assessPossibility(
  item: Possibility,
  profile: DeviceProfile,
): FeasibilityAssessment {
  if (item.feasibility === "AI not needed") {
    return {
      verdict: "AUTOMATION IS BETTER",
      confidence: "high",
      summary: "A deterministic automation path is the safer starting point.",
      reasons: [
        "This guide explicitly marks AI as unnecessary for the core outcome.",
      ],
      missingChecks: [],
    };
  }

  if (profileIsEmpty(profile)) {
    return {
      verdict: "INSUFFICIENT EVIDENCE",
      confidence: "low",
      summary:
        "Add at least one device or operating-system detail before making a compatibility claim.",
      reasons: [
        "The guide has requirements, but no user hardware has been provided to compare against them.",
      ],
      missingChecks: [
        "Exact device model",
        "Operating-system and firmware version",
      ],
    };
  }

  const reasons: string[] = [];
  const missingChecks: string[] = [];
  const deviceText = profile.device.toLowerCase();
  const os = profile.operatingSystem.toLowerCase();

  if (
    item.proofStatus === "Needs device verification" ||
    item.feasibility === "Model-dependent"
  ) {
    missingChecks.push("Exact model, hardware revision and firmware");
  }
  if (
    profile.offline &&
    item.requirements.some((requirement) =>
      /network|internet|online/i.test(requirement),
    )
  ) {
    reasons.push(
      "Your offline preference conflicts with a documented network requirement.",
    );
    missingChecks.push(
      "A local-only alternative or a deliberate exception to the offline preference",
    );
  }
  if (
    os.includes("ios") &&
    item.requirements.some((requirement) =>
      /linux|raspberry|android|windows|macos/i.test(requirement),
    )
  ) {
    reasons.push(
      "The selected operating system does not match at least one stated requirement.",
    );
    missingChecks.push("A supported host or operating-system path");
  }
  if (/old|spare|unknown|not sure/.test(deviceText)) {
    reasons.push(
      "The device description is broad, so hardware capability is not established.",
    );
    missingChecks.push("CPU, memory, storage and supported software versions");
  }

  if (missingChecks.length > 0) {
    return {
      verdict: reasons.some((reason) =>
        /conflicts|does not match/i.test(reason),
      )
        ? "PARTIALLY FEASIBLE"
        : "INSUFFICIENT EVIDENCE",
      confidence: "medium",
      summary:
        "The guide has a documented direction, but your setup still needs a compatibility check.",
      reasons:
        reasons.length > 0
          ? reasons
          : ["The exact device and version evidence is incomplete."],
      missingChecks: [...new Set(missingChecks)],
    };
  }

  if (item.feasibility === "Feasible") {
    return {
      verdict: "FEASIBLE",
      confidence: "medium",
      summary:
        "The catalogue has a documented path and no profile conflict was found.",
      reasons: [
        "The selected setup does not contradict the recorded guide requirements.",
      ],
      missingChecks: [
        "Run the guide's own verification steps on the exact device",
      ],
    };
  }

  return {
    verdict: "AI-ASSISTED",
    confidence: "medium",
    summary:
      "The outcome is plausible with the listed tools, but model quality and setup still matter.",
    reasons: [
      "The guide identifies a documented AI-assisted path for this outcome.",
    ],
    missingChecks: [
      "Confirm model performance, memory use and the exact software versions",
    ],
  };
}
