# Quantifying Support and Sales Feedback for Product Prioritization (Lượng hóa phản hồi từ Sales và Support để ưu tiên lộ trình sản phẩm)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-voice-of-customer-product-bridge` | **License:** MIT

- **EN:** Transforms qualitative Sales objections, churn reasons, and Support tickets into ARR-weighted Voice of Customer (VoC) intelligence that guides Product roadmap decisions.
- **VI:** **Lượng hóa phản hồi từ Sales và Support để ưu tiên lộ trình sản phẩm** - Chuyển hóa lý do từ chối mua hàng, nguyên nhân rời bỏ và ticket hỗ trợ thành dữ liệu Tiếng nói khách hàng (VoC) gắn trọng số ARR nhằm định hướng quyết định phát triển sản phẩm.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Quantifying Support and Sales Feedback for Product Prioritization** (**Lượng hóa phản hồi từ Sales và Support để ưu tiên lộ trình sản phẩm**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Resolving friction between Sales/CS ('we need feature X now') and Product ('we only hear anecdotes').
- Building a quarterly Voice of Customer synthesis ahead of Product roadmap planning.
- Tracking closed-lost revenue and churned ARR linked to specific product gaps.

**Sample Prompts (EN / VI):**
- *"Use `sal-voice-of-customer-product-bridge` to execute Quantifying Support and Sales Feedback for Product Prioritization for my current project."*
- *"Áp dụng skill `sal-voice-of-customer-product-bridge` (Lượng hóa phản hồi từ Sales và Support để ưu tiên lộ trình sản phẩm) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Quantifying Support and Sales Feedback for Product Prioritization."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Anecdotes start conversations, but ARR-weighted frequency and retention impact drive roadmap prioritization.
- Capture the underlying customer problem and workflow context, not just a verbatim feature request.
- Close the feedback loop: notify reps and customers when a requested capability ships or is explicitly declined.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **CRM Closed-Lost & Churn Data** | Deals lost and accounts churned with product-gap tags and associated ARR. |
| **Support & CS Feedback Tags** | Categorized feature requests, workaround friction, and bug themes from tickets/QBRs. |
| **Customer Segment Weights** | ICP tier and strategic segment tags so non-ICP noise does not skew roadmap. |
| **Product Planning Cadence** | Quarterly roadmap review dates and Product Manager domain owners. |

**Sample JSON Payload (`input.json`):**
```json
{
  "CRM Closed-Lost & Churn Data": "<Deals lost and accounts churned with product-gap>",
  "Support & CS Feedback Tags": "<Categorized feature requests, workaround frictio>",
  "Customer Segment Weights": "<ICP tier and strategic segment tags so non-ICP n>",
  "Product Planning Cadence": "<Quarterly roadmap review dates and Product Manag>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Standardize Lightweight Feedback Capture
  - Configure a unified intake tag/form across CRM, Support, and Slack capturing: Customer, ARR, Problem Statement, Workaround, and Urgency.
  - Require reps to describe the customer's job-to-be-done rather than writing 'Customer wants a button'.

### Step 2: Deduplicate and Cluster into Problem Themes
  - Group raw requests weekly into 10-15 canonical problem themes aligned to product areas.
  - Separate net-new ICP capability gaps from edge-case custom requests by non-ICP accounts.

### Step 3: Score Themes by ARR Impact and Frequency
  - Calculate total Blocked Pipeline ARR, At-Risk Renewal ARR, and Churned ARR per theme.
  - Weight Tier 1 ICP feedback higher than Tier 3 or one-off prospect requests.

### Step 4: Deliver Quarterly VoC Brief to Product Leadership
  - Present the top 5-10 themes with hard ARR numbers, representative customer quotes, and call-recording clips.
  - Jointly classify each theme as: Committed to Roadmap, Needs Discovery, or Explicitly Out of Scope.

### Step 5: Close the Loop Internally and Externally
  - Publish a concise status digest to Sales and CS after roadmap lock so reps know what to say to buyers.
  - Trigger automated notifications to requesting CSMs/AEs when a tracked feature enters beta or GA so they can re-engage lost deals.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Theme Priority Score = (Unique ICP Accounts Requesting * 1) + (Blocked Pipeline ARR / $50k) + (At-Risk/Churned ARR / $25k).
- Zero Roadmap Commitments Without PM Sign-Off: Sales/CS never promise delivery dates from raw intake status.
- Loop-Closure SLA: Notify requesting account owners within 5 business days of beta/GA launch.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Building whatever the loudest enterprise prospect asked for yesterday (roadmap whiplash).
- [!] Collecting thousands of uncategorized requests in a spreadsheet that Product never reads.
- [!] Never telling customers or reps when their requested feature actually shipped, missing easy win-back revenue.

### Verification Checklist
- [ ] Unified VoC intake schema capturing Problem, Workaround, ICP Tier, and ARR.
- [ ] ARR-weighted Top 10 Product Gap & Friction dashboard.
- [ ] Quarterly VoC Executive Synthesis deck with customer call clips.
- [ ] Closed-loop release notification workflow for Sales, CS, and requesting customers.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-voice-of-customer-product-bridge.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-voice-of-customer-product-bridge` (Windows) or `~/.gemini/config/plugins/sal-voice-of-customer-product-bridge` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-voice-of-customer-product-bridge/` into `.agents/skills/sal-voice-of-customer-product-bridge` or `.claude/skills/sal-voice-of-customer-product-bridge`.

### Repository Layout / Cấu trúc tệp
```text
sal-voice-of-customer-product-bridge/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-voice-of-customer-product-bridge/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
