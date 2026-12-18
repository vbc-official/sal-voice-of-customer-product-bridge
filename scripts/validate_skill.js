#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
