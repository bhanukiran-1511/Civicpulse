initEnterpriseShell("insights");

// 1. Line Chart: SLA Compliance Trend
new Chart(document.getElementById("slaTrendChart"), {
    type: "line",
    data: {
        labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        datasets: [
            {
                label: "CivicPulse AI Triage (%)",
                data: [71, 74, 78, 82, 85, 88.4],
                borderColor: "#1d5fa7",
                backgroundColor: "rgba(29, 95, 167, 0.08)",
                borderWidth: 2.5,
                fill: true,
                tension: 0.3
            },
            {
                label: "Legacy Manual Desk (%)",
                data: [68, 67, 69, 68, 70, 69],
                borderColor: "#94a3b8",
                borderDash: [5, 5],
                borderWidth: 2,
                tension: 0.2
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } },
        scales: {
            y: { min: 55, max: 100, ticks: { callback: (v) => v + "%", font: { size: 11 } } },
            x: { ticks: { font: { size: 11 } } }
        }
    }
});

// 2. Bar Chart: Citizen Application Funnel
new Chart(document.getElementById("funnelChart"), {
    type: "bar",
    data: {
        labels: ["Started Check", "Completed 4-Step", "Matched Scheme", "First-Time-Right Docs"],
        datasets: [
            {
                label: "Citizen Retention (%)",
                data: [100, 88, 74, 69],
                backgroundColor: ["#0b1f33", "#133150", "#1d5fa7", "#15803d"],
                borderRadius: 4
            }
        ]
    },
    options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { max: 100, ticks: { callback: (v) => v + "%", font: { size: 11 } } },
            y: { ticks: { font: { size: 11 } } }
        }
    }
});

// 3. Interactive Ward Heatmap Matrix
const wards = [
    { code: "W-45", name: "Malleshwaram", sla: 92, open: 14, bottleneck: "None — Operating above benchmark", action: "Maintain current roster" },
    { code: "W-82", name: "Indiranagar", sla: 87, open: 23, bottleneck: "BESCOM feeder timer faults", action: "1 preventive night patrol scheduled" },
    { code: "W-174", name: "HSR Layout", sla: 81, open: 39, bottleneck: "Stormwater silt clearing", action: "Deploy 2 additional desilting units" },
    { code: "W-150", name: "Bellandur", sla: 76, open: 64, bottleneck: "BWSSB valve pressure complaints", action: "Prioritize ORR arterial main audit" },
    { code: "W-151", name: "Koramangala", sla: 71, open: 58, bottleneck: "Arterial pothole patching backlog", action: "Auto-escalate P1 craters > 18h" },
    { code: "W-149", name: "Varthur", sla: 69, open: 71, bottleneck: "Solid waste tipper coverage gaps", action: "Reallocate 3 backup tippers from East Zone" }
];

const matrixEl = document.getElementById("wardMatrix");
matrixEl.innerHTML = wards
    .map((w, i) => {
        const tone =
            w.sla >= 85
                ? "border-emerald-300 bg-emerald-50/70 text-emerald-950"
                : w.sla >= 75
                    ? "border-amber-300 bg-amber-50/70 text-amber-950"
                    : "border-red-300 bg-red-50/70 text-red-950";
        return `
      <button onclick="inspectWard(${i})" class="text-left p-3 rounded border ${tone} hover:shadow-xs transition cursor-pointer">
        <div class="flex justify-between items-center text-[11px] font-mono font-bold opacity-75">
          <span>${w.code}</span>
          <span>${w.open} open</span>
        </div>
        <div class="font-bold text-sm mt-1 truncate">${w.name}</div>
        <div class="text-lg font-extrabold tabular-nums mt-1">${w.sla}% <span class="text-[11px] font-normal">SLA</span></div>
      </button>`;
    })
    .join("");

function inspectWard(idx) {
    const w = wards[idx];
    document.getElementById("wardDetailBanner").innerHTML = `
    <div class="flex flex-wrap justify-between items-center gap-2">
      <div>
        <strong class="text-[#0b1f33] text-sm">${w.code} • ${w.name} (${w.sla}% On-Time SLA)</strong>
        <div class="mt-1">Primary Bottleneck: <strong>${w.bottleneck}</strong></div>
      </div>
      <div class="bg-white border border-slate-300 px-3 py-1.5 rounded font-semibold text-[#1d5fa7]">
        Recommended Action: ${w.action}
      </div>
    </div>
  `;
}

inspectWard(4);