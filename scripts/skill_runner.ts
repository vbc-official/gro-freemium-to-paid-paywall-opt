import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
