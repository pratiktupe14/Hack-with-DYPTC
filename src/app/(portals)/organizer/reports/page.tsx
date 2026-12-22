"use client";

import { Download, Printer } from "lucide-react";
import { exportRowsToCsv, exportRowsToExcelXml } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import { ManagementCard } from "@/components/management/management-primitives";

export default function OrganizerReportsPage() {
  const store = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const reports = [
    { id: "attendance", title: "Attendance", headers: ["ID", "Name", "Checked In", "Time"], rows: store.participants.map((p) => [p.id, p.fullName, p.checkedIn, p.checkedInAt ?? ""]) },
    { id: "registration", title: "Registration", headers: ["ID", "Team", "Leader", "Status"], rows: store.registrations.map((r) => [r.id, r.teamName, r.leaderName, r.status]) },
    { id: "committees", title: "Committee Performance", headers: ["Committee", "Head", "Members", "Progress %"], rows: store.committees.map((c) => [c.name, c.headName, c.memberCount, c.progressPct]) },
    { id: "volunteers", title: "Volunteer Duties", headers: ["ID", "Name", "Duty", "Shift", "Present"], rows: store.volunteers.map((v) => [v.id, v.name, v.duty, v.shift, v.present]) },
    { id: "venue", title: "Venue Allocation", headers: ["Team", "Building", "Room", "Table"], rows: store.teams.map((t) => [t.name, t.assignedBuilding, t.assignedRoom, t.assignedTable]) },
    { id: "transport", title: "Transportation", headers: ["Bus", "Pickup", "Capacity", "Teams"], rows: store.buses.map((b) => [b.busNumber, b.pickupLocation, b.capacity, b.assignedTeamIds.join(";")]) },
    { id: "food", title: "Food Distribution", headers: ["Meal", "Planned", "Redeemed", "Remaining"], rows: store.meals.map((m) => [m.meal, m.plannedCount, m.redeemedCount, m.plannedCount - m.redeemedCount]) },
    { id: "rest", title: "Rest Areas", headers: ["Name", "Zone", "Capacity", "Assigned"], rows: store.restAreas.map((r) => [r.name, r.zone, r.mattressCapacity, r.assignedCount]) },
    { id: "inventory", title: "Inventory", headers: ["Item", "Total", "Avail", "Damaged", "Missing"], rows: store.inventory.map((i) => [i.name, i.totalQty, i.availableQty, i.damagedQty, i.missingQty]) },
    { id: "incidents", title: "Incidents", headers: ["ID", "Category", "Priority", "Status"], rows: store.incidents.map((i) => [i.id, i.category, i.priority, i.status]) },
    { id: "support", title: "Support Tickets", headers: ["ID", "Subject", "Priority", "Status"], rows: store.tickets.map((t) => [t.id, t.subject, t.priority, t.status]) },
    { id: "expenses", title: "Expenses", headers: ["ID", "Committee", "Amount INR", "Status"], rows: store.expenseRequests.map((e) => [e.id, e.committee, e.requestedAmountINR, e.status]) },
  ];

  return (
    <OrganizerShell
      pageTitle="Operational Reports"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Reports" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Formula-Safe Exports
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">12 Operational Reports</h2>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
        >
          <Printer className="h-3.5 w-3.5" />Print Summary
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((rep) => (
          <ManagementCard key={rep.id} className="flex flex-col justify-between gap-4 p-5">
            <div>
              <h3 className="mgmt-heading text-sm">{rep.title}</h3>
              <p className="mt-0.5 text-[11px] text-[#64748B]">{rep.rows.length} live demo row(s)</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  exportRowsToCsv(`HWD2027-ORG-${rep.id}.csv`, rep.headers, rep.rows);
                  showToast({ title: `${rep.title} CSV exported` });
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
              >
                <Download className="h-3.5 w-3.5" />CSV
              </button>
              <button
                type="button"
                onClick={() => {
                  exportRowsToExcelXml(`HWD2027-ORG-${rep.id}.xls`, rep.title, rep.headers, rep.rows);
                  showToast({ title: `${rep.title} Excel exported` });
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-[10px] border border-[#1D4ED8]/30 bg-white py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
              >
                <Download className="h-3.5 w-3.5" />Excel
              </button>
            </div>
          </ManagementCard>
        ))}
      </div>
    </OrganizerShell>
  );
}
