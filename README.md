# Optimizing Freemium Limits, Trial Prompts, and Upgrade Paywalls (Tối ưu giới hạn Freemium, lời nhắc dùng thử và Paywall nâng cấp trả phí)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-freemium-to-paid-paywall-opt` | **License:** MIT

- **EN:** Calibrates freemium usage caps, reverse-trial triggers, and contextual upgrade paywalls to maximize free-to-paid conversion without hurting organic word-of-mouth.
- **VI:** **Tối ưu giới hạn Freemium, lời nhắc dùng thử và Paywall nâng cấp trả phí** - Tinh chỉnh hạn mức bản miễn phí, điểm kích hoạt dùng thử ngược và paywall nâng cấp theo ngữ cảnh nhằm tối đa hóa tỷ lệ chuyển đổi trả phí mà không cản trở truyền miệng tự nhiên.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Optimizing Freemium Limits, Trial Prompts, and Upgrade Paywalls** (**Tối ưu giới hạn Freemium, lời nhắc dùng thử và Paywall nâng cấp trả phí**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Free tier users are active and happy, yet free-to-paid conversion sits below 2-3%.
- Users churn immediately after hitting a hard paywall before experiencing core product value.
- Deciding which features belong in Free vs. Pro vs. Team tiers.

**Sample Prompts (EN / VI):**
- *"Use `gro-freemium-to-paid-paywall-opt` to execute Optimizing Freemium Limits, Trial Prompts, and Upgrade Paywalls for my current project."*
- *"Áp dụng skill `gro-freemium-to-paid-paywall-opt` (Tối ưu giới hạn Freemium, lời nhắc dùng thử và Paywall nâng cấp trả phí) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Optimizing Freemium Limits, Trial Prompts, and Upgrade Paywalls."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Value must precede the paywall: let users hit the Aha-Moment before gating scale or collaboration.
- Gate on value metrics (usage volume, seats, automation, history) rather than basic usability.
- Contextual upgrade prompts at the moment of need convert 3-5x better than generic pricing banners.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Free vs. Paid Feature Usage Data** | Feature adoption rates, usage distributions (p50, p75, p90), and correlation with paid upgrades. |
| **Current Conversion Funnel** | Free-to-Trial, Trial-to-Paid, and Free-to-Paid conversion rates by cohort and acquisition source. |
| **Pricing & Tier Structure** | Current plan names, price points, billing intervals (monthly/annual), and gated limits. |
| **Retention & Support Feedback** | D30 free-user retention rate and top cancellation or upgrade-hesitation survey responses. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Free vs. Paid Feature Usage Data": "<Feature adoption rates, usage distributions (p50>",
  "Current Conversion Funnel": "<Free-to-Trial, Trial-to-Paid, and Free-to-Paid c>",
  "Pricing & Tier Structure": "<Current plan names, price points, billing interv>",
  "Retention & Support Feedback": "<D30 free-user retention rate and top cancellatio>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Audit Value Metric vs. Usage Distribution
  - Plot usage percentiles (p50, p75, p90, p95) of free users against current free-tier limits.
  - Identify whether limits are too generous (95% never hit them) or too tight (users hit them before activation).

### Step 2: Separate Activation Features from Monetization Features
  - Keep core single-player creation/utility free so users activate and generate word-of-mouth.
  - Gate scale, team permissions, advanced exports, analytics history, and AI/automation credits behind paid tiers.

### Step 3: Design Contextual Paywall Modals
  - Trigger upgrade modals inline when a user clicks a locked feature or hits 80%/100% of a quota.
  - Show clear value preview, 1-click trial or upgrade CTA, and transparent pricing (defaulting to annual with monthly toggle).

### Step 4: Evaluate Reverse Trial vs. Opt-In Trial
  - Test giving new signups 7-14 days of full Pro access automatically (Reverse Trial) before gracefully downgrading to Free.
  - Send usage-summary emails at Day 3, Day 10, and 24 hours before downgrade showing what features they will lose.

### Step 5: Monitor Conversion vs. Retention Trade-Off
  - Track Free-to-Paid conversion alongside D30 free-user retention and viral invite rate.
  - Ensure tighter limits increase net MRR rather than merely shrinking the top-of-funnel organic pool.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Optimal Free Limit Placement: Set usage caps around the 75th-85th percentile of activated free users.
- Benchmark Free-to-Paid Conversion: 2-5% for broad B2C/prosumer freemium; 8-15% for qualified B2B reverse trials.
- Paywall Modal Anatomy: Locked Feature Name + Benefit Headline + Visual Preview + Social Proof + Primary CTA.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Gating essential onboarding steps behind a credit card wall, cratering activation.
- [!] Showing a generic 'Upgrade to Pro' banner that does not explain why the user needs Pro right now.
- [!] Changing free-tier limits retroactively for existing users without grandfathering or generous grace periods, triggering backlash.

### Verification Checklist
- [ ] Usage percentile audit and recommended free-tier quota thresholds.
- [ ] Feature-gating matrix (Free vs. Pro vs. Team).
- [ ] Contextual paywall UI copy and trigger-timing specification.
- [ ] Reverse-trial email/in-app lifecycle sequence.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-freemium-to-paid-paywall-opt.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-freemium-to-paid-paywall-opt` (Windows) or `~/.gemini/config/plugins/gro-freemium-to-paid-paywall-opt` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-freemium-to-paid-paywall-opt/` into `.agents/skills/gro-freemium-to-paid-paywall-opt` or `.claude/skills/gro-freemium-to-paid-paywall-opt`.

### Repository Layout / Cấu trúc tệp
```text
gro-freemium-to-paid-paywall-opt/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-freemium-to-paid-paywall-opt/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
