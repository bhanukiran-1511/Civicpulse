initEnterpriseShell("grievances");

let tickets = CivicStore.getTickets();
let activeFilter = "ALL";
let searchQuery = "";

function classifyIssue(text) {
    const lower = text.toLowerCase();
    if (lower.includes("water") || lower.includes("pipe") || lower.includes("sewage") || lower.includes("leak")) {
        return { dept: "BWSSB • Water & Sewerage", priority: "High", sla: 24, assignee: "R. Venkatesh (AEE)" };
    }
    if (lower.includes("light") || lower.includes("pole") || lower.includes("wire") || lower.includes("power")) {
        return { dept: "BESCOM • Streetlights", priority: "Medium", sla: 36, assignee: "K. Manjunath (JE)" };
    }
    if (lower.includes("pothole") || lower.includes("road") || lower.includes("drain") || lower.includes("flood")) {
        return { dept: "BBMP • Roads & Storm Drains", priority: "Critical", sla: 18, assignee: "S. Nandini (EE)" };
    }
    if (lower.includes("garbage") || lower.includes("waste") || lower.includes("trash") || lower.includes("clean")) {
        return { dept: "BSWML • Solid Waste", priority: "Low", sla: 24, assignee: "P. Raghavendra (HI)" };
    }
    return { dept: "BBMP • General Civic Cell", priority: "Medium", sla: 48, assignee: "Zonal Duty Officer" };
}

function renderDashboard() {
    document.getElementById("kpiTotal").textContent = tickets.length;
    document.getElementById("kpiResolved").textContent = tickets.filter((t) => t.status === "Resolved").length;
    document.getElementById("kpiProgress").textContent = tickets.filter((t) => t.status === "In Progress").length;
    document.getElementById("kpiEscalated").textContent = tickets.filter((t) => t.status === "Escalated").length;

    const visible = tickets.filter((t) => {
        const matchesStatus = activeFilter === "ALL" || t.status === activeFilter;
        const matchesText =
            t.id.toLowerCase().includes(searchQuery) ||
            t.ward.toLowerCase().includes(searchQuery) ||
            t.summary.toLowerCase().includes(searchQuery) ||
            t.dept.toLowerCase().includes(searchQuery);
        return matchesStatus && matchesText;
    });

    const badgeClasses = {
        Resolved: "bg-emerald-50 text-emerald-800 border-emerald-200",
        "In Progress": "bg-amber-50 text-amber-800 border-amber-200",
        Escalated: "bg-red-50 text-red-800 border-red-200"
    };

    const tbody = document.getElementById("ticketTableBody");
    tbody.innerHTML = visible
        .map(
            (t) => `
      <tr class="hover:bg-slate-50/80 transition align-top">
        <td class="py-3.5 px-4 whitespace-nowrap">
          <div class="font-mono text-xs font-bold text-[#0b1f33]">${t.id}</div>
          <div class="text-xs text-slate-600 mt-0.5">${t.ward}</div>
        </td>
        <td class="py-3.5 px-4">
          <div class="text-xs font-bold text-[#1d5fa7]">${t.dept}</div>
          <div class="text-slate-800 text-xs sm:text-sm mt-0.5">${t.summary}</div>
        </td>
        <td class="py-3.5 px-4 whitespace-nowrap">
          <span class="inline-block text-[11px] font-bold px-2 py-0.5 rounded border ${badgeClasses[t.status]}">${t.status}</span>
          <div class="text-[11px] text-slate-500 mt-1 tabular-nums">
            ${t.status === "Resolved" ? "Closed" : t.slaHoursLeft < 0 ? `Breached (${Math.abs(t.slaHoursLeft)}h)` : `${t.slaHoursLeft}h left`}
          </div>
        </td>
        <td class="py-3.5 px-4 whitespace-nowrap text-right">
          <button onclick="openTicketDrawer('${t.id}')" class="bg-white hover:bg-slate-100 text-[#0b1f33] border border-slate-300 text-xs font-semibold px-3 py-1.5 rounded cursor-pointer">
            Inspect / Act
          </button>
        </td>
      </tr>`
        )
        .join("");
}

function openTicketDrawer(id) {
    const t = tickets.find((item) => item.id === id);
    if (!t) return;

    document.getElementById("tdId").textContent = `${t.id} • ${t.dept}`;
    document.getElementById("tdWard").textContent = t.ward;

    document.getElementById("tdBody").innerHTML = `
    <div class="p-4 bg-slate-50 border border-slate-200 rounded space-y-2 text-xs">
      <div class="text-sm font-semibold text-slate-900">${t.summary}</div>
      <div class="flex justify-between pt-2 border-t border-slate-200 text-slate-600">
        <span>Assigned Officer: <strong class="text-slate-800">${t.assignee}</strong></span>
        <span>Priority: <strong class="text-slate-800">${t.priority}</strong></span>
      </div>
    </div>

    <div>
      <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">Chain-of-Custody Audit Log</h4>
      <div class="border-l-2 border-slate-300 ml-2 pl-4 space-y-4">
        ${t.logs
            .map(
                (l) => `
          <div class="relative">
            <span class="w-2.5 h-2.5 rounded-full bg-[#1d5fa7] absolute -left-[21px] top-1"></span>
            <div class="text-[11px] font-semibold text-slate-500">${l.time} • <span class="text-slate-800">${l.actor}</span></div>
            <div class="text-xs text-slate-700 mt-0.5">${l.note}</div>
          </div>`
            )
            .join("")}
      </div>
    </div>

    ${t.status !== "Resolved"
            ? `<div class="pt-4 border-t border-slate-200 flex gap-2">
            <button onclick="updateTicketStatus('${t.id}', 'Resolved')" class="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold py-2.5 px-3 rounded cursor-pointer">
              Verify &amp; Mark Resolved
            </button>
            <button onclick="updateTicketStatus('${t.id}', 'Escalated')" class="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold py-2.5 px-3 rounded cursor-pointer">
              Escalate to Zonal Head
            </button>
          </div>`
            : `<div class="p-3 bg-emerald-50 border border-emerald-200 rounded text-xs font-semibold text-emerald-800">
            This grievance has been verified and closed.
          </div>`
        }
  `;

    document.getElementById("ticketBackdrop").classList.remove("hidden");
    document.getElementById("ticketDrawer").classList.remove("translate-x-full");
}

function updateTicketStatus(id, newStatus) {
    tickets = tickets.map((t) => {
        if (t.id !== id) return t;
        const note =
            newStatus === "Resolved"
                ? "Field resolution verified and ticket closed by Duty Officer."
                : "Escalated to Zonal Joint Commissioner for priority intervention.";
        return {
            ...t,
            status: newStatus,
            slaHoursLeft: newStatus === "Resolved" ? 0 : t.slaHoursLeft,
            logs: [...t.logs, { time: "04 Dec, Just now", actor: "Public Service Analyst", note }]
        };
    });
    CivicStore.saveTickets(tickets);
    CivicStore.updateSidebarBadges();
    renderDashboard();
    openTicketDrawer(id);
}

function closeTicketDrawer() {
    document.getElementById("ticketBackdrop").classList.add("hidden");
    document.getElementById("ticketDrawer").classList.add("translate-x-full");
}

document.getElementById("ticketSummary").addEventListener("input", (e) => {
    const c = classifyIssue(e.target.value);
    document.getElementById("detectedDeptPreview").textContent = `${c.dept} (${c.priority} • ${c.sla}h SLA)`;
});

document.getElementById("ticketForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const ward = document.getElementById("ticketWard").value;
    const summary = document.getElementById("ticketSummary").value.trim();
    if (!summary) return;

    const c = classifyIssue(summary);
    const nextId = `BBMP-2026-${8842 + tickets.length}`;

    tickets.unshift({
        id: nextId,
        ward,
        zone: "Bengaluru Urban",
        dept: c.dept,
        summary,
        priority: c.priority,
        status: "In Progress",
        assignee: c.assignee,
        slaHoursLeft: c.sla,
        created: "04 Dec 2026, 10:28 AM",
        logs: [
            { time: "04 Dec, 10:28 AM", actor: "Citizen Portal", note: "Grievance submitted via web intake." },
            { time: "04 Dec, 10:28 AM", actor: "CivicPulse NLP Engine", note: `Auto-routed to ${c.dept} (${c.sla}h SLA).` }
        ]
    });

    CivicStore.saveTickets(tickets);
    CivicStore.updateSidebarBadges();
    document.getElementById("ticketSummary").value = "";
    renderDashboard();
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => {
            b.className = "filter-btn bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold px-3 py-1.5 rounded cursor-pointer";
        });
        btn.className = "filter-btn bg-[#133150] text-white text-xs font-semibold px-3 py-1.5 rounded cursor-pointer";
        activeFilter = btn.dataset.status;
        renderDashboard();
    });
});

document.getElementById("ticketSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderDashboard();
});

function resetDemoTickets() {
    localStorage.removeItem("civicpulse_enterprise_tickets");
    tickets = CivicStore.getTickets();
    CivicStore.updateSidebarBadges();
    renderDashboard();
}

renderDashboard();