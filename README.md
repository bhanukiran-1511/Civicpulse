# CivicPulse GPS — Citizen Welfare & Municipal Service Delivery Prototype

[![Live Sandbox](https://img.shields.io/badge/Live%20Sandbox-Netlify-0D9488?style=for-the-badge)](https://stellar-kitsune-c9d555.netlify.app/)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20Tailwind%20CSS%20%7C%20Vanilla%20JS%20%7C%20Chart.js-0F172A?style=for-the-badge)]()
[![Domain](https://img.shields.io/badge/Domain-GovTech%20%26%20Public%20Service%20Delivery-1E3A8A?style=for-the-badge)]()

**CivicPulse GPS** is an interactive prototype designed to reduce citizen friction in public welfare discovery and municipal grievance triage. Built around a low-cognitive-load UX flow, deterministic scheme eligibility matching, automated department routing with SLA tracking, and ward-level telemetry, the sandbox demonstrates how civic intake and operational visibility can work together in a single cohesive web application.

> **Live Deployment:** [https://stellar-kitsune-c9d555.netlify.app/](https://stellar-kitsune-c9d555.netlify.app/)

---

## Problem Statement & Citizen Delivery Gap

Urban welfare and municipal service portals often break down across three touchpoints:

* **High Welfare Drop-Off:** Citizens navigate fragmented scheme portals and dense policy documents without clear eligibility signals or document checklists, leading to incomplete applications and high counter rejection rates.
* **Manual Grievance Bottlenecks:** Unstructured service complaints suffer from misrouted department handoffs, inconsistent SLA visibility, and reactive escalations.
* **Disconnected Policy Visibility:** Administrators lack a unified view of intake conversion funnels, department SLA adherence, and ward-level service bottlenecks.

---

## Core Modules & Architecture

CivicPulse GPS is structured as a multi-page static web application with shared state/store utilities and data visualizations:

* **Welfare Scheme Discovery & Readiness (`index.html`)**
  * **4-Parameter Household Intake:** Screens citizens using *Age Bracket*, *Primary Livelihood / Occupation*, *Annual Household Income*, and *Priority Assistance Need*, paired with one-click citizen persona presets.
  * **Weighted Eligibility Matching & Explainability:** Evaluates Central DBT and Karnataka State schemes (such as PMKVY 4.0, NAPS-2, and Karnataka Yuva Nidhi) with transparent match scoring.
  * **Pre-Submission Document Readiness Drawer:** Surfaces required verification items (such as NPCI-seeded bank accounts, FRUITS ID, and Certificate of Verification) and generates a pre-screening acknowledgement ID (`ACK-XXXXXX`) to catch missing items before counter submission.

* **Grievance Triage & SLA Command (`grievances.html`)**
  * **Automated Department Classification:** Categorizes unstructured citizen complaints toward civic/utility bodies (such as BWSSB, BESCOM, BBMP, and BSWML) with live SLA timers and status tracking.
  * **Chain-of-Custody Audit Drawer:** Tracks complaint intake, routing, and resolution checkpoints for accountability and operational review.

* **Policy & Ward Telemetry (`insights.html`)**
  * **SLA & Funnel Analytics:** Visualizes SLA compliance trends and citizen intake drop-off funnels using `Chart.js`.
  * **Ward Bottleneck Matrix:** Highlights ward-level service performance so supervisors can spot lagging wards (`<75%` SLA) and prioritize field follow-ups.

---

## Sandbox Benchmark Model & v2.0 Roadmap

### Simulated Benchmark Highlights (Prototype Model)
* **On-Time SLA Compliance:** Modeled at **88.4%** vs. a **69.0%** legacy baseline (**+19.4%** improvement) through faster department routing.
* **Counter Rejection Reduction:** Modeled **34%** fewer incomplete facilitation-center submissions via pre-submission checklist verification.
* **Citizen Screening Speed:** Designed for **<60-second** guided scheme discovery and readiness checks.

### Planned v2.0 Production Enhancements
* **Verified Identity & Document Connectors:** Integrate consent-based credential checks (such as DigiLocker / API Setu) in place of self-reported checkboxes.
* **Backend & Role-Based Access Control (RBAC):** Add a persistent API and database layer with distinct views for citizens, field/ward staff, and administrators.
* **Confidence-Scored Hybrid Triage:** Pair rule/keyword triage with confidence thresholds and human-in-the-loop escalation for multi-department or ambiguous grievances.

---

## Project Structure

```text
civicpulse-gps/
├── index.html          # Citizen welfare eligibility & readiness engine
├── grievances.html     # Grievance intake, department routing & SLA view
├── insights.html       # SLA trends, conversion funnel & ward matrix
├── js/                 # Application logic, store fallback & scheme/triage rules
├── css/                # Stylesheets / Tailwind configuration (if separate)
└── README.md           # Project documentation
