#!/usr/bin/env bash
set -euo pipefail

repo="${1:-kaushalrog/possible-ai}"

gh auth status --active >/dev/null

if ! gh repo view "$repo" >/dev/null 2>&1; then
  gh repo create "$repo" --public --source=. --remote=origin --push
elif ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "https://github.com/${repo}.git"
fi

declare -A labels=(
  [feature]="#8b5cf6"
  [bug]="#dc2626"
  [enhancement]="#2563eb"
  [refactor]="#64748b"
  [documentation]="#0891b2"
  [security]="#be123c"
  [performance]="#ea580c"
  [research]="#7c3aed"
  [priority-critical]="#991b1b"
  [priority-high]="#c2410c"
  [priority-medium]="#ca8a04"
  [priority-low]="#65a30d"
  [needs-triage]="#6b7280"
  [confirmed]="#16a34a"
  [in-progress]="#2563eb"
  [blocked]="#7f1d1d"
  [ready-for-review]="#0f766e"
  [good-first-issue]="#22c55e"
  [help-wanted]="#14b8a6"
  [research-needed]="#8b5cf6"
  [design-needed]="#db2777"
)

for label in "${!labels[@]}"; do
  gh label create "$label" --repo "$repo" --color "${labels[$label]}" --force >/dev/null
done

for milestone in \
  "M0: Repository foundation" \
  "M1: Visual discovery experience" \
  "M2: Possibility catalogue" \
  "M3: Device and compatibility engine" \
  "M4: Research discovery" \
  "M5: Implementation guides" \
  "M6: Accounts and persistence" \
  "M7: Public beta" \
  "M8: v1.0 release"; do
  gh api "repos/${repo}/milestones" -f title="$milestone" >/dev/null 2>&1 || true
done

echo "Repository bootstrap complete for ${repo}. Create the project board in GitHub using the milestone names above."
