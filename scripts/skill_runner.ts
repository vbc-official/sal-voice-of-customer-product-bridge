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
