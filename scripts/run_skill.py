#!/usr/bin/env python3
"""Python runner and input validator for gro-freemium-to-paid-paywall-opt."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "337",
  "slug": "gro-freemium-to-paid-paywall-opt",
  "title": "Optimizing Freemium Limits, Trial Prompts, and Upgrade Paywalls",
  "description": "Calibrates freemium usage caps, reverse-trial triggers, and contextual upgrade paywalls to maximize free-to-paid conversion without hurting organic word-of-mouth.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Free vs. Paid Feature Usage Data",
      "detail": "Feature adoption rates, usage distributions (p50, p75, p90), and correlation with paid upgrades."
    },
    {
      "field": "Current Conversion Funnel",
      "detail": "Free-to-Trial, Trial-to-Paid, and Free-to-Paid conversion rates by cohort and acquisition source."
    },
    {
      "field": "Pricing & Tier Structure",
      "detail": "Current plan names, price points, billing intervals (monthly/annual), and gated limits."
    },
    {
      "field": "Retention & Support Feedback",
      "detail": "D30 free-user retention rate and top cancellation or upgrade-hesitation survey responses."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Audit Value Metric vs. Usage Distribution",
      "actions": [
        "Plot usage percentiles (p50, p75, p90, p95) of free users against current free-tier limits.",
        "Identify whether limits are too generous (95% never hit them) or too tight (users hit them before activation)."
      ]
    },
    {
      "stepTitle": "Separate Activation Features from Monetization Features",
      "actions": [
        "Keep core single-player creation/utility free so users activate and generate word-of-mouth.",
        "Gate scale, team permissions, advanced exports, analytics history, and AI/automation credits behind paid tiers."
      ]
    },
    {
      "stepTitle": "Design Contextual Paywall Modals",
      "actions": [
        "Trigger upgrade modals inline when a user clicks a locked feature or hits 80%/100% of a quota.",
        "Show clear value preview, 1-click trial or upgrade CTA, and transparent pricing (defaulting to annual with monthly toggle)."
      ]
    },
    {
      "stepTitle": "Evaluate Reverse Trial vs. Opt-In Trial",
      "actions": [
        "Test giving new signups 7-14 days of full Pro access automatically (Reverse Trial) before gracefully downgrading to Free.",
        "Send usage-summary emails at Day 3, Day 10, and 24 hours before downgrade showing what features they will lose."
      ]
    },
    {
      "stepTitle": "Monitor Conversion vs. Retention Trade-Off",
      "actions": [
        "Track Free-to-Paid conversion alongside D30 free-user retention and viral invite rate.",
        "Ensure tighter limits increase net MRR rather than merely shrinking the top-of-funnel organic pool."
      ]
    }
  ],
  "rules": [
    "Optimal Free Limit Placement: Set usage caps around the 75th-85th percentile of activated free users.",
    "Benchmark Free-to-Paid Conversion: 2-5% for broad B2C/prosumer freemium; 8-15% for qualified B2B reverse trials.",
    "Paywall Modal Anatomy: Locked Feature Name + Benefit Headline + Visual Preview + Social Proof + Primary CTA."
  ],
  "pitfalls": [
    "Gating essential onboarding steps behind a credit card wall, cratering activation.",
    "Showing a generic 'Upgrade to Pro' banner that does not explain why the user needs Pro right now.",
    "Changing free-tier limits retroactively for existing users without grandfathering or generous grace periods, triggering backlash."
  ],
  "checklist": [
    "Usage percentile audit and recommended free-tier quota thresholds.",
    "Feature-gating matrix (Free vs. Pro vs. Team).",
    "Contextual paywall UI copy and trigger-timing specification.",
    "Reverse-trial email/in-app lifecycle sequence."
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
