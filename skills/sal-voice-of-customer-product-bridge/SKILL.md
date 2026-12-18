---
name: sal-voice-of-customer-product-bridge
description: >-
  Use when: Resolving friction between Sales/CS ('we need feature X now') and Product ('we only hear anecdotes'). Transforms qualitative Sales objections, churn reasons, and Support tickets into ARR-weighted Voice of Customer (VoC) intelligence that guides Product roadmap decisions. Produces: Unified VoC intake schema capturing Problem, Workaround, ICP Tier, and ARR. | Kích hoạt khi cần: Lượng hóa phản hồi từ Sales và Support để ưu tiên lộ trình sản phẩm - Chuyển hóa lý do từ chối mua hàng, nguyên nhân rời bỏ và ticket hỗ trợ thành dữ liệu Tiếng nói khách hàng (VoC) gắn trọng số ARR nhằm định hướng quyết định phát triển sản phẩm..
---

# Quantifying Support and Sales Feedback for Product Prioritization (Lượng hóa phản hồi từ Sales và Support để ưu tiên lộ trình sản phẩm)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-voice-of-customer-product-bridge`
> **VI Summary:** Chuyển hóa lý do từ chối mua hàng, nguyên nhân rời bỏ và ticket hỗ trợ thành dữ liệu Tiếng nói khách hàng (VoC) gắn trọng số ARR nhằm định hướng quyết định phát triển sản phẩm.

## 1. When to Use / Khi nào kích hoạt
- Resolving friction between Sales/CS ('we need feature X now') and Product ('we only hear anecdotes').
- Building a quarterly Voice of Customer synthesis ahead of Product roadmap planning.
- Tracking closed-lost revenue and churned ARR linked to specific product gaps.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Anecdotes start conversations, but ARR-weighted frequency and retention impact drive roadmap prioritization.
- Capture the underlying customer problem and workflow context, not just a verbatim feature request.
- Close the feedback loop: notify reps and customers when a requested capability ships or is explicitly declined.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **CRM Closed-Lost & Churn Data** | Deals lost and accounts churned with product-gap tags and associated ARR. |
| **Support & CS Feedback Tags** | Categorized feature requests, workaround friction, and bug themes from tickets/QBRs. |
| **Customer Segment Weights** | ICP tier and strategic segment tags so non-ICP noise does not skew roadmap. |
| **Product Planning Cadence** | Quarterly roadmap review dates and Product Manager domain owners. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Theme Priority Score = (Unique ICP Accounts Requesting * 1) + (Blocked Pipeline ARR / $50k) + (At-Risk/Churned ARR / $25k).
- Zero Roadmap Commitments Without PM Sign-Off: Sales/CS never promise delivery dates from raw intake status.
- Loop-Closure SLA: Notify requesting account owners within 5 business days of beta/GA launch.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Building whatever the loudest enterprise prospect asked for yesterday (roadmap whiplash).
- [!] Collecting thousands of uncategorized requests in a spreadsheet that Product never reads.
- [!] Never telling customers or reps when their requested feature actually shipped, missing easy win-back revenue.

### Verification Checklist
- [ ] Unified VoC intake schema capturing Problem, Workaround, ICP Tier, and ARR.
- [ ] ARR-weighted Top 10 Product Gap & Friction dashboard.
- [ ] Quarterly VoC Executive Synthesis deck with customer call clips.
- [ ] Closed-loop release notification workflow for Sales, CS, and requesting customers.
