const CivicStore = {
    schemes: [
        {
            id: "PMKVY-4",
            code: "MSDE-2026-04",
            level: "Central DBT",
            title: "Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0)",
            ministry: "Ministry of Skill Development & Entrepreneurship",
            benefit: "Free NSQF Level 4/5 technical certification + ₹8,000 DBT placement stipend",
            processingTime: "14 Working Days",
            portal: "skillindiadigital.gov.in",
            docs: [
                "Government-issued Photo Identity Proof (e-KYC linked)",
                "DBT-Enabled Savings Bank Passbook",
                "Highest Academic Qualification Marksheet / Provisional Certificate",
                "Domicile / Local Residence Proof"
            ],
            rules: { age: ["student", "adult"], occ: ["student"], inc: ["low", "mid"], need: ["skill"] }
        },
        {
            id: "YUVA-NIDHI",
            code: "GOK-SDEL-2026",
            level: "State Scheme",
            title: "Karnataka Yuva Nidhi Unemployment Assistance",
            ministry: "Dept. of Skill Development, Entrepreneurship & Livelihood (GoK)",
            benefit: "₹3,000/month DBT for Degree holders & ₹1,500/month for Diploma holders (up to 24 months)",
            processingTime: "21 Working Days",
            portal: "sevasindhugs.karnataka.gov.in",
            docs: [
                "Degree / Diploma Convocation or Provisional Certificate (2025/2026 Batch)",
                "Karnataka Domicile Proof (Minimum 6 years study certificate)",
                "Bank Account Seeded with NPCI Mapper",
                "Self-Declaration of Unemployed Status"
            ],
            rules: { age: ["student"], occ: ["student"], inc: ["low", "mid", "high"], need: ["skill", "credit"] }
        },
        {
            id: "NAPS-2",
            code: "DGT-NAPS-02",
            level: "Central DBT",
            title: "National Apprenticeship Promotion Scheme (NAPS-2)",
            ministry: "Directorate General of Training (DGT)",
            benefit: "12-month paid industry apprenticeship with 25% government DBT stipend reimbursement",
            processingTime: "10 Working Days",
            portal: "apprenticeshipindia.gov.in",
            docs: [
                "Identity Proof & PAN Card",
                "Engineering / Degree / Diploma Marksheets",
                "Active NAPS Candidate Profile Registration Number"
            ],
            rules: { age: ["student", "adult"], occ: ["student", "salaried"], inc: ["low", "mid", "high"], need: ["skill"] }
        },
        {
            id: "PM-JAY",
            code: "NHA-AB-01",
            level: "Central DBT",
            title: "Ayushman Bharat – Arogya Karnataka (AB-ArK)",
            ministry: "National Health Authority & Dept. of Health (GoK)",
            benefit: "₹5,00,000 annual cashless secondary & tertiary hospitalization cover across empanelled hospitals",
            processingTime: "7 Working Days",
            portal: "beneficiary.nha.gov.in",
            docs: [
                "BPL / Antyodaya Ration Card or SECC Family ID",
                "Government Photo ID for all family members",
                "State Revenue Income Certificate (for co-payment category)"
            ],
            rules: { age: ["student", "adult", "senior"], occ: ["farmer", "msme", "student", "salaried"], inc: ["low"], need: ["health"] }
        },
        {
            id: "PM-SVANIDHI",
            code: "MOHUA-SVA-03",
            level: "Central DBT",
            title: "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)",
            ministry: "Ministry of Housing & Urban Affairs",
            benefit: "Collateral-free working capital loan (₹10k → ₹20k → ₹50k) + 7% interest subsidy + ₹1,200/yr UPI cashback",
            processingTime: "15 Working Days",
            portal: "pmsvanidhi.mohua.gov.in",
            docs: [
                "Certificate of Vending (CoV) or ULB Letter of Recommendation (LoR)",
                "Voter ID / Government Photo Identification",
                "Active UPI-Linked Savings Bank Account"
            ],
            rules: { age: ["adult", "senior"], occ: ["msme"], inc: ["low", "mid"], need: ["credit"] }
        },
        {
            id: "PM-KISAN",
            code: "MOAFW-KIS-01",
            level: "Central DBT",
            title: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
            ministry: "Ministry of Agriculture & Farmers Welfare",
            benefit: "₹6,000 annual direct income support disbursed in three equal ₹2,000 installments",
            processingTime: "30 Working Days",
            portal: "pmkisan.gov.in",
            docs: [
                "Mutation & Record of Rights (RTC / Pahani) Land Ownership Document",
                "FRUITS Farmer Registration ID (Karnataka)",
                "NPCI-Seeded Bank Passbook"
            ],
            rules: { age: ["adult", "senior"], occ: ["farmer"], inc: ["low", "mid"], need: ["credit"] }
        },
        {
            id: "PMAY-U",
            code: "MOHUA-HSG-02",
            level: "Central DBT",
            title: "Pradhan Mantri Awas Yojana – Urban 2.0 (BLC / ISS)",
            ministry: "Ministry of Housing & Urban Affairs",
            benefit: "Up to ₹2.50 Lakh central & state subsidy for first all-weather pucca dwelling unit",
            processingTime: "45 Working Days",
            portal: "pmaymis.gov.in",
            docs: [
                "Tahsildar-Issued Annual Family Income Certificate (< ₹3L for EWS)",
                "Notarized Self-Affidavit of No Pucca House Anywhere in India",
                "Approved Building Plan / Khata Extract"
            ],
            rules: { age: ["adult", "senior"], occ: ["farmer", "msme", "salaried"], inc: ["low", "mid"], need: ["housing"] }
        },
        {
            id: "IGNOAPS",
            code: "MORD-NSAP-01",
            level: "State Scheme",
            title: "Sandhya Suraksha & Indira Gandhi Senior Pension",
            ministry: "Directorate of Social Security & Pensions (GoK)",
            benefit: "₹1,200/month direct pension credit + concessional BMTC transit pass",
            processingTime: "30 Working Days",
            portal: "nadakacheri.karnataka.gov.in",
            docs: [
                "Age Proof Certificate (60+ / 65+ Years)",
                "BPL Ration Card or Revenue Income Certificate",
                "Single-Holder Savings Bank Passbook"
            ],
            rules: { age: ["senior"], occ: ["farmer", "msme", "salaried", "student"], inc: ["low", "mid"], need: ["credit", "health"] }
        }
    ],

    defaultTickets: [
        {
            id: "BBMP-2026-8841",
            ward: "Ward 150 • Bellandur",
            zone: "Mahadevapura Zone",
            dept: "BWSSB • Water & Sewerage",
            summary: "Main 300mm feeder line pressure drop and valve leakage near Outer Ring Road service lane",
            priority: "High",
            status: "In Progress",
            assignee: "R. Venkatesh (Asst. Exec. Engineer)",
            slaHoursLeft: 14,
            created: "03 Dec 2026, 06:20 PM",
            logs: [
                { time: "03 Dec, 06:20 PM", actor: "Citizen Portal", note: "Grievance logged with geo-tagged photo." },
                { time: "03 Dec, 06:21 PM", actor: "CivicPulse NLP Engine", note: "Auto-classified to BWSSB (Confidence: 96.4%). 24h SLA assigned." },
                { time: "03 Dec, 08:15 PM", actor: "Zonal Control Room", note: "Dispatched field valve inspection crew to Bellandur Junction." }
            ]
        },
        {
            id: "BBMP-2026-8839",
            ward: "Ward 82 • Indiranagar",
            zone: "East Zone",
            dept: "BESCOM • Streetlights",
            summary: "6 consecutive LED streetlight poles non-operational along 12th Main commercial stretch",
            priority: "Medium",
            status: "Resolved",
            assignee: "K. Manjunath (Jr. Engineer)",
            slaHoursLeft: 0,
            created: "02 Dec 2026, 09:05 PM",
            logs: [
                { time: "02 Dec, 09:05 PM", actor: "Citizen Portal", note: "Reported dark stretch near 12th Main." },
                { time: "02 Dec, 09:06 PM", actor: "CivicPulse NLP Engine", note: "Routed to BESCOM Streetlight Division (36h SLA)." },
                { time: "03 Dec, 04:30 PM", actor: "K. Manjunath", note: "Feeder relay MCB replaced; all 6 luminaires restored and verified." }
            ]
        },
        {
            id: "BBMP-2026-8835",
            ward: "Ward 151 • Koramangala",
            zone: "South Zone",
            dept: "BBMP • Roads & Storm Drains",
            summary: "Deep carriageway crater obstructing BMTC bus stop bay near Sony World Signal",
            priority: "Critical",
            status: "Escalated",
            assignee: "S. Nandini (Executive Engineer)",
            slaHoursLeft: -5,
            created: "01 Dec 2026, 09:40 AM",
            logs: [
                { time: "01 Dec, 09:40 AM", actor: "Citizen Portal", note: "High-risk road crater reported on arterial corridor." },
                { time: "01 Dec, 09:41 AM", actor: "CivicPulse NLP Engine", note: "Flagged Critical P1 (18h SLA) due to arterial transit impact." },
                { time: "02 Dec, 03:45 AM", actor: "SLA Watchdog", note: "SLA breached. Auto-escalated to Zonal Joint Commissioner." }
            ]
        },
        {
            id: "BBMP-2026-8831",
            ward: "Ward 45 • Malleshwaram",
            zone: "West Zone",
            dept: "BSWML • Solid Waste",
            summary: "Missed wet-waste auto-tipper pickup for 2 consecutive mornings on 8th Cross",
            priority: "Low",
            status: "Resolved",
            assignee: "P. Raghavendra (Health Inspector)",
            slaHoursLeft: 0,
            created: "01 Dec 2026, 08:15 AM",
            logs: [
                { time: "01 Dec, 08:15 AM", actor: "Citizen Portal", note: "Missed door-to-door collection reported." },
                { time: "01 Dec, 01:20 PM", actor: "P. Raghavendra", note: "Backup auto-tipper deployed; route roster updated." }
            ]
        },
        {
            id: "BBMP-2026-8828",
            ward: "Ward 174 • HSR Layout",
            zone: "Bommanahalli Zone",
            dept: "BBMP • Roads & Storm Drains",
            summary: "Silt accumulation blocking shoulder stormwater grating in Sector 2",
            priority: "High",
            status: "In Progress",
            assignee: "M. Karthik (Asst. Engineer)",
            slaHoursLeft: 22,
            created: "03 Dec 2026, 11:10 AM",
            logs: [
                { time: "03 Dec, 11:10 AM", actor: "Citizen Portal", note: "Pre-rain silt blockage logged." },
                { time: "03 Dec, 11:11 AM", actor: "CivicPulse NLP Engine", note: "Routed to Storm Water Drain (SWD) maintenance cell." }
            ]
        }
    ],

    getTickets() {
        const saved = localStorage.getItem("civicpulse_enterprise_tickets");
        if (saved) return JSON.parse(saved);
        localStorage.setItem("civicpulse_enterprise_tickets", JSON.stringify(this.defaultTickets));
        return this.defaultTickets;
    },

    saveTickets(tickets) {
        localStorage.setItem("civicpulse_enterprise_tickets", JSON.stringify(tickets));
    },

    getSavedSchemes() {
        return JSON.parse(localStorage.getItem("civicpulse_saved_schemes") || "[]");
    },

    toggleSavedScheme(id) {
        let saved = this.getSavedSchemes();
        if (saved.includes(id)) {
            saved = saved.filter((s) => s !== id);
        } else {
            saved.push(id);
        }
        localStorage.setItem("civicpulse_saved_schemes", JSON.stringify(saved));
        this.updateSidebarBadges();
        return saved;
    },

    updateSidebarBadges() {
        const openCount = this.getTickets().filter((t) => t.status !== "Resolved").length;
        const savedCount = this.getSavedSchemes().length;
        const badgeTickets = document.getElementById("navTicketCount");
        const badgeSaved = document.getElementById("navSavedCount");
        if (badgeTickets) badgeTickets.textContent = openCount;
        if (badgeSaved) badgeSaved.textContent = savedCount;
    }
};

// Inject Shared Enterprise Sidebar & Topbar
function initEnterpriseShell(activePage) {
    const navItems = [
        { id: "eligibility", href: "index.html", label: "Scheme Eligibility", sub: "DBT & State Entitlements", badgeId: "navSavedCount" },
        { id: "grievances", href: "grievances.html", label: "Grievance & SLA Desk", sub: "Ward Command & Routing", badgeId: "navTicketCount" },
        { id: "insights", href: "insights.html", label: "Policy & Ward Telemetry", sub: "SLA & Funnel Analytics", badgeId: null }
    ];

    const sidebarHTML = `
    <aside id="mobileSidebar" class="fixed inset-y-0 left-0 z-40 w-64 bg-[#0b1f33] text-slate-200 flex flex-col border-r border-slate-800 transform -translate-x-full lg:translate-x-0 transition-transform duration-200">
      <div class="p-5 border-b border-slate-800 flex items-center justify-between">
        <a href="index.html" class="flex items-center gap-3">
          <div class="w-9 h-9 rounded bg-[#1d5fa7] text-white font-bold text-sm grid place-items-center shadow-inner">CP</div>
          <div>
            <div class="font-bold text-white tracking-tight text-base leading-none">CivicPulse <span class="text-sky-400">GPS</span></div>
            <div class="text-[11px] text-slate-400 mt-1">Public Service Delivery Suite</div>
          </div>
        </a>
        <button onclick="toggleMobileSidebar()" class="lg:hidden text-slate-400 hover:text-white text-lg">✕</button>
      </div>

      <div class="px-4 py-3 border-b border-slate-800/80 bg-[#081726]">
        <label class="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1">Active Jurisdiction</label>
        <div class="text-xs font-semibold text-slate-200 flex items-center justify-between">
          <span>BBMP • Bengaluru Urban</span>
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
        </div>
      </div>

      <nav class="flex-1 p-3 space-y-1.5 overflow-y-auto">
        <div class="px-2.5 pt-1 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Core Modules</div>
        ${navItems
            .map((item) => {
                const isActive = item.id === activePage;
                return `
            <a href="${item.href}" class="flex items-center justify-between px-3 py-2.5 rounded-md transition ${isActive
                        ? "bg-[#163656] text-white border-l-4 border-sky-400 font-semibold"
                        : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                    }">
              <div>
                <div class="text-sm leading-tight">${item.label}</div>
                <div class="text-[11px] text-slate-400 mt-0.5">${item.sub}</div>
              </div>
              ${item.badgeId
                        ? `<span id="${item.badgeId}" class="text-xs font-bold tabular-nums px-2 py-0.5 rounded bg-slate-800 text-sky-300 border border-slate-700">0</span>`
                        : ""
                    }
            </a>`;
            })
            .join("")}
      </nav>

      <div class="p-4 border-t border-slate-800 bg-[#081726] text-xs">
        <div class="text-slate-400">Logged in as</div>
        <div class="font-semibold text-white mt-0.5">Public Service Analyst</div>
        <div class="text-[11px] text-slate-400 mt-0.5">Sandbox Build v2.6 • Dec 2026</div>
      </div>
    </aside>
  `;

    const shellRoot = document.getElementById("sidebarRoot");
    if (shellRoot) shellRoot.innerHTML = sidebarHTML;
    CivicStore.updateSidebarBadges();
}

function toggleMobileSidebar() {
    const el = document.getElementById("mobileSidebar");
    if (el) el.classList.toggle("-translate-x-full");
}
