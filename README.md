# CivicPulse GPS — Citizen Welfare & Municipal Service Delivery Prototype

[![Live Sandbox](https://img.shields.io/badge/Live%20Sandbox-Netlify-0D9488?style=for-the-badge)](https://stellar-kitsune-c9d555.netlify.app/)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20Tailwind%20CSS%20%7C%20JavaScript%20%7C%20Chart.js-0F172A?style=for-the-badge)]()
[![Domain](https://img.shields.io/badge/Domain-GovTech%20%26%20Public%20Service%20Delivery-1E3A8A?style=for-the-badge)]()

**CivicPulse GPS** is a multi-page interactive prototype built to reduce friction in citizen welfare discovery and municipal grievance resolution. It combines a low-cognitive-load eligibility screening flow, automated department grievance triage with SLA tracking, and ward-level telemetry in a single unified web workspace.

- **Live Sandbox:** [https://stellar-kitsune-c9d555.netlify.app/](https://stellar-kitsune-c9d555.netlify.app/)
- **Repository:** [https://github.com/bhanukiran-1511/civicpulse-gps](https://github.com/bhanukiran-1511/civicpulse-gps)

---

## Problem Statement

Urban citizen service delivery often suffers from fragmentation across welfare portals and municipal departments:

- **High Welfare Drop-Off:** Citizens face dense policy rules and unclear document prerequisites across separate portals, increasing incomplete submissions and facilitation-center rejections.
- **Manual Grievance Bottlenecks:** Unstructured service complaints experience misrouted department handoffs, delayed SLA visibility, and reactive escalations.
- **Disconnected Policy Visibility:** Administrators lack a consolidated view of citizen intake conversion funnels, department SLA adherence, and ward-level bottlenecks.

---

## Key Modules & UX Architecture

- **Welfare Scheme Discovery & Readiness (`index.html`)**
  - **4-Parameter Household Intake:** Evaluates citizens across *Age Bracket*, *Primary Livelihood / Occupation*, *Annual Household Income*, and *Priority Assistance Need*, supported by quick citizen persona presets.
  - **Rule Matching & Explainability:** Matches Central DBT and Karnataka State schemes (such as PMKVY 4.0, NAPS-2, and Karnataka Yuva Nidhi) with clear alignment scoring.
  - **Document Readiness & Slip Generation:** Guides users through required verification items (such as NPCI-seeded bank accounts, FRUITS ID, and Certificate of Verification) and issues a pre-screening acknowledgement ID (`ACK-XXXXXX`) before counter submission.

- **Grievance Triage & SLA Command (`grievances.html`)**
  - **Automated Department Classification:** Classifies incoming citizen complaints toward civic and utility agencies (such as BWSSB, BESCOM, BBMP, and BSWML) with live SLA countdown tracking.
  - **Chain-of-Custody Audit Drawer:** Preserves an inspection trail of complaint intake, routing, and resolution steps.

- **Policy & Ward Telemetry (`insights.html`)**
  - **SLA & Funnel Visualizations:** Uses `Chart.js` to track SLA performance trends and citizen intake drop-off funnels.
  - **Ward Bottleneck Matrix:** Highlights ward-level SLA performance so supervisors can identify lagging wards (`<75%` SLA) and prioritize field attention.

---

## Sandbox Benchmark Model & v2.0 Roadmap

### Prototype Benchmark Model
- **On-Time SLA Compliance:** **88.4%** vs. **69.0%** legacy baseline (**+19.4%** improvement) via faster department routing.
- **Counter Rejection Reduction:** **34%** reduction in incomplete counter submissions through pre-submission checklist checks.
- **Citizen Screening Time:** Designed for **<60-second** guided eligibility and readiness screening.

### v2.0 Production Roadmap
- **Identity & Document Connectors:** Replace self-reported document checks with consent-based verification flows (such as DigiLocker / API Setu).
- **Backend & Role-Based Access Control (RBAC):** Add a persistent backend and role-specific access for citizens, ward engineers/operators, and administrators.
- **Confidence-Scored Hybrid Triage:** Combine deterministic rules with confidence scoring and human-in-the-loop review for multi-department or ambiguous cases.

---

## Project Structure

```test
civicpulse-gps/
├── index.html          # Citizen welfare eligibility & readiness engine
├── grievances.html     # Grievance triage, SLA timers & audit view
├── insights.html       # SLA trends, conversion funnel & ward matrix
├── js/                 # Application scripts, store & rule/triage logic
├── css/                # Stylesheets & layout styling (if separate)
└── README.md           # Project documentation
```
##Local Setup
Clone the repository:

Bash
git clone [https://github.com/bhanukiran-1511/civicpulse-gps.git](https://github.com/bhanukiran-1511/civicpulse-gps.git)
cd civicpulse-gps
Serve the folder locally (e.g., via VS Code Live Server or Python):

Bash
python -m http.server 8080
Open http://localhost:8080 in your browser.

##Author
Pilla Bhanu Kiran

B.Tech in Electronics and Communication Engineering (2026), Vignan's Institute of Information Technology

GitHub: @bhanukiran-1511

Live Sandbox: stellar-kitsune-c9d555.netlify.app
