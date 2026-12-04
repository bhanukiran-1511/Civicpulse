initEnterpriseShell("eligibility");

let currentLevelFilter = "ALL";
let lastMatchedSchemes = [];

function applyPreset(age, occ, inc, need) {
  document.getElementById("ageGroup").value = age;
  document.getElementById("occupation").value = occ;
  document.getElementById("income").value = inc;
  document.getElementById("need").value = need;
  runEligibilityCheck();
}

function setLevelFilter(level, btn) {
  currentLevelFilter = level;
  document.querySelectorAll(".lvl-btn").forEach((b) => {
    b.className = "lvl-btn bg-slate-100 text-slate-700 hover:bg-slate-200 px-2.5 py-1.5 rounded font-semibold cursor-pointer";
  });
  btn.className = "lvl-btn bg-[#133150] text-white px-2.5 py-1.5 rounded font-semibold cursor-pointer";
  renderSchemeCards();
}

function runEligibilityCheck(event) {
  if (event) event.preventDefault();

  const age = document.getElementById("ageGroup").value;
  const occ = document.getElementById("occupation").value;
  const inc = document.getElementById("income").value;
  const need = document.getElementById("need").value;

  lastMatchedSchemes = CivicStore.schemes
    .map((scheme) => {
      let score = 0;
      const matchedCriteria = [];

      if (scheme.rules.need.includes(need)) {
        score += 40;
        matchedCriteria.push("Need Category");
      }
      if (scheme.rules.occ.includes(occ)) {
        score += 30;
        matchedCriteria.push("Occupation Rule");
      }
      if (scheme.rules.inc.includes(inc)) {
        score += 20;
        matchedCriteria.push("Income Ceiling");
      }
      if (scheme.rules.age.includes(age)) {
        score += 10;
        matchedCriteria.push("Age Bracket");
      }
      return { ...scheme, score, matchedCriteria };
    })
    .filter((s) => s.score >= 50)
    .sort((a, b) => b.score - a.score);

  renderSchemeCards();
}

function renderSchemeCards() {
  const savedIds = CivicStore.getSavedSchemes();
  const visible =
    currentLevelFilter === "ALL"
      ? lastMatchedSchemes
      : lastMatchedSchemes.filter((s) => s.level === currentLevelFilter);

  document.getElementById("resultSummaryTitle").textContent = `${visible.length} Verified Scheme${visible.length === 1 ? "" : "s"} Matched`;
  document.getElementById("resultSummarySub").textContent = "Click 'Verify Documents & Generate Slip' to run pre-submission readiness check.";

  const container = document.getElementById("schemeList");
  if (visible.length === 0) {
    container.innerHTML = `<div class="bg-white border border-slate-200 rounded-md p-6 text-sm text-slate-600">No schemes matched this filter combination. Switch to <strong>All Levels</strong> or adjust household intake parameters.</div>`;
    return;
  }

  container.innerHTML = visible
    .map((s) => {
      const isSaved = savedIds.includes(s.id);
      return `
      <article class="bg-white border border-slate-200 rounded-md p-5 hover:border-slate-300 transition">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-bold uppercase px-2 py-0.5 rounded ${s.level === "Central DBT" ? "bg-sky-50 text-sky-800 border border-sky-200" : "bg-amber-50 text-amber-800 border border-amber-200"
        }">${s.level}</span>
            <span class="text-xs font-mono text-slate-400">${s.code}</span>
          </div>
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded tabular-nums">
            ${s.score}% Policy Match
          </span>
        </div>

        <h3 class="text-base font-bold text-[#0b1f33]">${s.title}</h3>
        <p class="text-xs text-slate-500 mt-0.5">${s.ministry}</p>

        <div class="mt-3 p-3 bg-[#f8fafc] border border-slate-200/80 rounded text-sm text-slate-800">
          <strong>Entitlement:</strong> ${s.benefit}
        </div>

        <div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div>
            <span>SLA Turnaround: <strong class="text-slate-800">${s.processingTime}</strong></span>
            <span class="mx-2 text-slate-300">|</span>
            <span>Matched: ${s.matchedCriteria.join(", ")}</span>
          </div>
        </div>

        <div class="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <button onclick="toggleBookmark('${s.id}')" class="text-xs font-semibold px-3 py-1.5 rounded border cursor-pointer ${isSaved ? "bg-amber-50 text-amber-800 border-amber-300" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
        }">
            ${isSaved ? "★ Shortlisted" : "☆ Shortlist Scheme"}
          </button>

          <button onclick="openSchemeDrawer('${s.id}')" class="bg-[#133150] hover:bg-[#0b1f33] text-white text-xs font-semibold px-4 py-2 rounded transition cursor-pointer">
            Verify Documents &amp; Generate Slip →
          </button>
        </div>
      </article>`;
    })
    .join("");
}

function toggleBookmark(id) {
  CivicStore.toggleSavedScheme(id);
  renderSchemeCards();
}

function openSchemeDrawer(schemeId) {
  const s = CivicStore.schemes.find((item) => item.id === schemeId);
  if (!s) return;

  document.getElementById("drawerCode").textContent = `${s.level} • ${s.code}`;
  document.getElementById("drawerTitle").textContent = s.title;

  document.getElementById("drawerBody").innerHTML = `
    <div class="p-3.5 bg-sky-50 border border-sky-200 rounded text-xs text-sky-950">
      <strong>Official Intake Portal:</strong> <span class="font-mono">${s.portal}</span><br/>
      <span class="text-sky-800">Complete the pre-submission document verification below to generate a Ward Facilitation Reference Slip.</span>
    </div>

    <div>
      <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">Mandatory Verification Checklist</h4>
      <div class="space-y-2">
        ${s.docs
      .map(
        (doc, idx) => `
          <label class="flex items-start gap-2.5 p-3 border border-slate-200 rounded hover:bg-slate-50 cursor-pointer text-sm">
            <input type="checkbox" checked class="doc-check mt-0.5 accent-[#1d5fa7]" onchange="updateReadinessCount(${s.docs.length})" />
            <span class="text-slate-800">${doc}</span>
          </label>`
      )
      .join("")}
      </div>
    </div>

    <div class="p-4 bg-slate-50 border border-slate-200 rounded flex items-center justify-between">
      <span class="text-xs font-semibold text-slate-700">Document Readiness Score</span>
      <span id="readinessPercent" class="text-sm font-bold text-emerald-700 tabular-nums">100% Ready (${s.docs.length}/${s.docs.length})</span>
    </div>

    <button onclick="generateAckSlip('${s.code}', '${s.title.replace(/'/g, "\\'")}')" class="w-full bg-[#1d5fa7] hover:bg-[#164b85] text-white font-semibold text-sm py-2.5 px-4 rounded cursor-pointer">
      Generate Citizen Readiness Slip
    </button>

    <div id="ackSlipOutput"></div>
  `;

  document.getElementById("drawerBackdrop").classList.remove("hidden");
  document.getElementById("schemeDrawer").classList.remove("translate-x-full");
}

function updateReadinessCount(total) {
  const checked = document.querySelectorAll(".doc-check:checked").length;
  const pct = Math.round((checked / total) * 100);
  const el = document.getElementById("readinessPercent");
  el.textContent = `${pct}% Ready (${checked}/${total})`;
  el.className = pct === 100 ? "text-sm font-bold text-emerald-700 tabular-nums" : "text-sm font-bold text-amber-700 tabular-nums";
}

function generateAckSlip(code, title) {
  const refNo = `ACK-${Math.floor(100000 + Math.random() * 900000)}`;
  document.getElementById("ackSlipOutput").innerHTML = `
    <div class="p-4 border-2 border-dashed border-emerald-600 bg-emerald-50/60 rounded text-xs space-y-1.5">
      <div class="flex justify-between font-bold text-emerald-900">
        <span>PRE-SCREENING ACKNOWLEDGEMENT</span>
        <span class="font-mono">${refNo}</span>
      </div>
      <div class="text-slate-700"><strong>Scheme:</strong> ${title} (${code})</div>
      <div class="text-slate-700"><strong>Status:</strong> Verified Ready for BangaloreOne / CSC Counter Submission</div>
      <div class="text-slate-500">Generated on 04 Dec 2026 • Valid for 30 days</div>
    </div>
  `;
}

function closeSchemeDrawer() {
  document.getElementById("drawerBackdrop").classList.add("hidden");
  document.getElementById("schemeDrawer").classList.add("translate-x-full");
}

document.getElementById("eligibilityForm").addEventListener("submit", runEligibilityCheck);
runEligibilityCheck();