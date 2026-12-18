#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
