#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="337"
SKILL_SLUG="gro-freemium-to-paid-paywall-opt"
REPO_URL="https://github.com/vbc-official/gro-freemium-to-paid-paywall-opt.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Free vs. Paid Feature Usage Data" "Feature adoption rates, usage distributions (p50, p75, p90), and correlation with paid upgrades."
  printf '  - %s: %s\n' "Current Conversion Funnel" "Free-to-Trial, Trial-to-Paid, and Free-to-Paid conversion rates by cohort and acquisition source."
  printf '  - %s: %s\n' "Pricing & Tier Structure" "Current plan names, price points, billing intervals (monthly/annual), and gated limits."
  printf '  - %s: %s\n' "Retention & Support Feedback" "D30 free-user retention rate and top cancellation or upgrade-hesitation survey responses."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Usage percentile audit and recommended free-tier quota thresholds."
  printf '%s\n' "2. [ ] Feature-gating matrix (Free vs. Pro vs. Team)."
  printf '%s\n' "3. [ ] Contextual paywall UI copy and trigger-timing specification."
  printf '%s\n' "4. [ ] Reverse-trial email/in-app lifecycle sequence."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
