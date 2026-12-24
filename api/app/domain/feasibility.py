from typing import Literal

from pydantic import BaseModel, Field

Verdict = Literal[
    "FEASIBLE",
    "AI-ASSISTED",
    "AUTOMATION IS BETTER",
    "PARTIALLY FEASIBLE",
    "INSUFFICIENT EVIDENCE",
]


class DeviceProfile(BaseModel):
    device: str = ""
    operating_system: str = "Not sure yet"
    budget: str = "₹0 / free software only"
    offline: bool = False


class FeasibilityInput(BaseModel):
    feasibility: Literal["Feasible", "AI-assisted", "AI not needed", "Model-dependent"]
    proof_status: Literal["Documented path", "Custom build", "Needs device verification"]
    requirements: list[str] = Field(default_factory=list)
    profile: DeviceProfile


class FeasibilityResult(BaseModel):
    verdict: Verdict
    confidence: Literal["high", "medium", "low"]
    summary: str
    reasons: list[str]
    missing_checks: list[str]


def assess_feasibility(request: FeasibilityInput) -> FeasibilityResult:
    if request.feasibility == "AI not needed":
        return FeasibilityResult(
            verdict="AUTOMATION IS BETTER",
            confidence="high",
            summary="A deterministic automation path is the safer starting point.",
            reasons=["The catalogue marks AI as unnecessary for the core outcome."],
            missing_checks=[],
        )

    profile = request.profile
    if not profile.device.strip() and profile.operating_system == "Not sure yet":
        return FeasibilityResult(
            verdict="INSUFFICIENT EVIDENCE",
            confidence="low",
            summary="Add a device or operating-system detail before making a compatibility claim.",
            reasons=[
                "No user hardware has been provided to compare against the guide requirements."
            ],
            missing_checks=["Exact device model", "Operating-system and firmware version"],
        )

    reasons: list[str] = []
    missing_checks: list[str] = []
    if request.proof_status == "Needs device verification" or request.feasibility == (
        "Model-dependent"
    ):
        missing_checks.append("Exact model, hardware revision and firmware")
    if profile.offline and any(
        "network" in item.lower() or "internet" in item.lower() for item in request.requirements
    ):
        reasons.append("The offline preference conflicts with a documented network requirement.")
        missing_checks.append("A local-only alternative or an explicit offline exception")
    if profile.operating_system.lower() == "ios" and any(
        token in item.lower()
        for item in request.requirements
        for token in ("linux", "android", "windows", "macos")
    ):
        reasons.append("The selected operating system does not match a stated requirement.")
        missing_checks.append("A supported host or operating-system path")

    if missing_checks:
        return FeasibilityResult(
            verdict="PARTIALLY FEASIBLE" if reasons else "INSUFFICIENT EVIDENCE",
            confidence="medium",
            summary=(
                "The guide has a documented direction, but the setup still needs "
                "a compatibility check."
            ),
            reasons=reasons or ["The exact device and version evidence is incomplete."],
            missing_checks=list(dict.fromkeys(missing_checks)),
        )

    return FeasibilityResult(
        verdict="FEASIBLE" if request.feasibility == "Feasible" else "AI-ASSISTED",
        confidence="medium",
        summary="The recorded setup does not contradict the guide requirements.",
        reasons=["The selected guide has a documented path for this type of outcome."],
        missing_checks=["Run the guide's verification steps on the exact device"],
    )
