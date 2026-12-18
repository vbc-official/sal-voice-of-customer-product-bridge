#!/usr/bin/env python3
"""Python runner and input validator for sal-voice-of-customer-product-bridge."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "372",
  "slug": "sal-voice-of-customer-product-bridge",
  "title": "Quantifying Support and Sales Feedback for Product Prioritization",
  "description": "Transforms qualitative Sales objections, churn reasons, and Support tickets into ARR-weighted Voice of Customer (VoC) intelligence that guides Product roadmap decisions.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "CRM Closed-Lost & Churn Data",
      "detail": "Deals lost and accounts churned with product-gap tags and associated ARR."
    },
    {
      "field": "Support & CS Feedback Tags",
      "detail": "Categorized feature requests, workaround friction, and bug themes from tickets/QBRs."
    },
    {
      "field": "Customer Segment Weights",
      "detail": "ICP tier and strategic segment tags so non-ICP noise does not skew roadmap."
    },
    {
      "field": "Product Planning Cadence",
      "detail": "Quarterly roadmap review dates and Product Manager domain owners."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Standardize Lightweight Feedback Capture",
      "actions": [
        "Configure a unified intake tag/form across CRM, Support, and Slack capturing: Customer, ARR, Problem Statement, Workaround, and Urgency.",
        "Require reps to describe the customer's job-to-be-done rather than writing 'Customer wants a button'."
      ]
    },
    {
      "stepTitle": "Deduplicate and Cluster into Problem Themes",
      "actions": [
        "Group raw requests weekly into 10-15 canonical problem themes aligned to product areas.",
        "Separate net-new ICP capability gaps from edge-case custom requests by non-ICP accounts."
      ]
    },
    {
      "stepTitle": "Score Themes by ARR Impact and Frequency",
      "actions": [
        "Calculate total Blocked Pipeline ARR, At-Risk Renewal ARR, and Churned ARR per theme.",
        "Weight Tier 1 ICP feedback higher than Tier 3 or one-off prospect requests."
      ]
    },
    {
      "stepTitle": "Deliver Quarterly VoC Brief to Product Leadership",
      "actions": [
        "Present the top 5-10 themes with hard ARR numbers, representative customer quotes, and call-recording clips.",
        "Jointly classify each theme as: Committed to Roadmap, Needs Discovery, or Explicitly Out of Scope."
      ]
    },
    {
      "stepTitle": "Close the Loop Internally and Externally",
      "actions": [
        "Publish a concise status digest to Sales and CS after roadmap lock so reps know what to say to buyers.",
        "Trigger automated notifications to requesting CSMs/AEs when a tracked feature enters beta or GA so they can re-engage lost deals."
      ]
    }
  ],
  "rules": [
    "Theme Priority Score = (Unique ICP Accounts Requesting * 1) + (Blocked Pipeline ARR / $50k) + (At-Risk/Churned ARR / $25k).",
    "Zero Roadmap Commitments Without PM Sign-Off: Sales/CS never promise delivery dates from raw intake status.",
    "Loop-Closure SLA: Notify requesting account owners within 5 business days of beta/GA launch."
  ],
  "pitfalls": [
    "Building whatever the loudest enterprise prospect asked for yesterday (roadmap whiplash).",
    "Collecting thousands of uncategorized requests in a spreadsheet that Product never reads.",
    "Never telling customers or reps when their requested feature actually shipped, missing easy win-back revenue."
  ],
  "checklist": [
    "Unified VoC intake schema capturing Problem, Workaround, ICP Tier, and ARR.",
    "ARR-weighted Top 10 Product Gap & Friction dashboard.",
    "Quarterly VoC Executive Synthesis deck with customer call clips.",
    "Closed-loop release notification workflow for Sales, CS, and requesting customers."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
