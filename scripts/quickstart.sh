#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="372"
SKILL_SLUG="sal-voice-of-customer-product-bridge"
REPO_URL="https://github.com/vbc-official/sal-voice-of-customer-product-bridge.git"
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
  printf '  - %s: %s\n' "CRM Closed-Lost & Churn Data" "Deals lost and accounts churned with product-gap tags and associated ARR."
  printf '  - %s: %s\n' "Support & CS Feedback Tags" "Categorized feature requests, workaround friction, and bug themes from tickets/QBRs."
  printf '  - %s: %s\n' "Customer Segment Weights" "ICP tier and strategic segment tags so non-ICP noise does not skew roadmap."
  printf '  - %s: %s\n' "Product Planning Cadence" "Quarterly roadmap review dates and Product Manager domain owners."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Unified VoC intake schema capturing Problem, Workaround, ICP Tier, and ARR."
  printf '%s\n' "2. [ ] ARR-weighted Top 10 Product Gap & Friction dashboard."
  printf '%s\n' "3. [ ] Quarterly VoC Executive Synthesis deck with customer call clips."
  printf '%s\n' "4. [ ] Closed-loop release notification workflow for Sales, CS, and requesting customers."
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
