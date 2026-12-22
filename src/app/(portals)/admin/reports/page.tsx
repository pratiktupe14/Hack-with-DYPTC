"use client";

import { useMemo, useState } from "react";
import { Download, FileSpreadsheet, Printer, Search } from "lucide-react";
import { exportRowsToCsv, exportRowsToExcelXml } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const REPORT_TYPES = [
  "Registrations",
  "Participants",
  "Teams",
  "College-wise",
  "State-wise",
  "Problem Selection",
  "Submissions",
  "Evaluation",
  "Shortlisting",
  "Payments",
  "Attendance",
  "Food",
  "Transportation",
  "Sponsors",
  "Finance",
  "Winners",
  "Certificates",
] as const;

export default function AdminReportsPage() {
  const s = useCommandStore();
  const showToast = useUIStore((st) => st.showToast);

  const [reportType, setReportType] = useState<(typeof REPORT_TYPES)[number]>("Registrations");
  const [query, setQuery] = useState("");

  const dataset = useMemo<{ headers: string[]; rows: Array<Array<string | number>> }>(() => {
    switch (reportType) {
      case "Registrations":
        return { headers: ["ID", "Team", "Leader", "College", "State", "Status"], rows: s.registrations.map((r) => [r.id, r.teamName, r.leaderName, r.college, r.state, r.status]) };
      case "Participants":
        return { headers: ["ID", "Name", "College", "State", "Team", "Checked In"], rows: s.participants.map((p) => [p.id, p.fullName, p.college, p.state, p.teamId ?? "Solo", p.checkedIn ? "Yes" : "No"]) };
      case "Teams":
        return { headers: ["ID", "Name", "Leader", "Members", "Status", "Shortlist"], rows: s.teams.map((t) => [t.id, t.name, t.leaderName, t.memberIds.length, t.registrationStatus, t.shortlistStatus]) };
      case "College-wise": {
        const m = new Map<string, number>();
        for (const p of s.participants) m.set(p.college, (m.get(p.college) ?? 0) + 1);
        return { headers: ["College", "Participants"], rows: Array.from(m.entries()) };
      }
      case "State-wise": {
        const m = new Map<string, number>();
        for (const p of s.participants) m.set(p.state, (m.get(p.state) ?? 0) + 1);
        return { headers: ["State", "Participants"], rows: Array.from(m.entries()) };
      }
      case "Problem Selection":
        return { headers: ["Code", "Title", "Domain", "Status", "Teams"], rows: s.missions.map((m) => [m.code, m.title, m.domain, m.status, s.teams.filter((t) => t.selectedMissionId === m.id).length]) };
      case "Submissions":
        return { headers: ["Sub ID", "Team", "Title", "Status", "Submitted"], rows: s.submissions.map((x) => [x.id, x.teamName, x.title, x.status, x.submittedAt]) };
      case "Evaluation":
        return { headers: ["Eval ID", "Sub ID", "Team", "Judge", "Total"], rows: s.evaluations.map((e) => [e.id, e.submissionId, e.teamId, e.judgeId, e.total]) };
      case "Shortlisting":
        return { headers: ["Team ID", "Name", "Status", "Payment", "Confirmed"], rows: s.teams.map((t) => [t.id, t.name, t.shortlistStatus, t.paymentStatus, t.finaleConfirmed ? "Yes" : "No"]) };
      case "Payments":
        return { headers: ["Txn ID", "Team", "Amount INR", "Status", "Reconciled"], rows: s.payments.map((p) => [p.id, p.teamName, p.amountINR, p.status, p.reconciled ? "Yes" : "No"]) };
      case "Attendance":
        return { headers: ["Participant", "Name", "In", "Out"], rows: s.participants.map((p) => [p.id, p.fullName, p.checkedInAt ?? "Pending", p.checkedOutAt ?? ""]) };
      case "Food":
        return { headers: ["Meal", "Planned", "Redeemed", "Remaining"], rows: s.meals.map((m) => [m.meal, m.plannedCount, m.redeemedCount, m.plannedCount - m.redeemedCount]) };
      case "Transportation":
        return { headers: ["Bus", "Pickup", "Capacity", "Teams"], rows: s.buses.map((b) => [b.busNumber, b.pickupLocation, b.capacity, b.assignedTeamIds.join(" | ")]) };
      case "Sponsors":
        return { headers: ["Company", "Category", "Stage", "Proposed INR", "Received INR"], rows: s.sponsors.map((x) => [x.companyName, x.category, x.stage, x.proposedAmountINR, x.receivedAmountINR]) };
      case "Finance":
        return { headers: ["ID", "Kind", "Category", "Label", "Planned INR", "Actual INR"], rows: s.financeEntries.map((f) => [f.id, f.kind, f.category, f.label, f.plannedINR, f.actualINR]) };
      case "Winners":
        return { headers: ["Award", "Category", "Amount INR", "Winner Team"], rows: s.prizeAllocations.map((p) => [p.label, p.category, p.amountINR, p.winnerTeamId ?? "Pending"]) };
      case "Certificates":
        return { headers: ["Code", "Recipient", "Team", "Category", "Issued", "Revoked"], rows: s.certificates.map((c) => [c.code, c.recipientName, c.teamName, c.category, c.issuedAt ?? "Pending", c.revoked ? "Yes" : "No"]) };
    }
  }, [reportType, s]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return dataset.rows;
    return dataset.rows.filter((r) => r.join(" ").toLowerCase().includes(q));
  }, [dataset.rows, query]);

  return (
    <AdminShell pageTitle="Reports & Exports" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Reports" }]}>
      <AdminIntro
        eyebrow="Analytics Export"
        title="Reports & Formula-Safe Exports"
        description="All 17 operational report datasets pulled live from the shared demo store. CSV & Excel (.xls) neutralize leading formula characters (=, +, -, @)."
        actions={
          <div className="flex flex-wrap gap-2 print:hidden">
            <Button variant="outline" size="sm" onClick={() => { exportRowsToCsv(`HWD2027-${reportType}.csv`, dataset.headers, filteredRows); showToast({ title: `Exported ${reportType}.csv` }); }}>
              <Download className="h-3.5 w-3.5" />Export CSV
            </Button>
            <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => { exportRowsToExcelXml(`HWD2027-${reportType}.xls`, reportType, dataset.headers, filteredRows); showToast({ title: `Exported ${reportType}.xls` }); }}>
              <FileSpreadsheet className="h-3.5 w-3.5" />Export Excel (.xls)
            </Button>
            <Button variant="outline" size="sm" onClick={() => window.print()}><Printer className="h-3.5 w-3.5" />Print PDF</Button>
          </div>
        }
      />
      <AdminBanner />

      <AdminCard className="flex flex-col gap-3 p-4 md:flex-row">
        <select aria-label="Select report dataset" value={reportType} onChange={(e) => setReportType(e.target.value as (typeof REPORT_TYPES)[number])} className="h-10 rounded-md border border-input bg-white px-3 text-sm text-[#0F172A]">
          {REPORT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter report rows..." className="pl-9" />
        </div>
      </AdminCard>

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[600px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr>{dataset.headers.map((h) => <th key={h} className="py-2 pr-4">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {filteredRows.length === 0 ? (
              <tr><td colSpan={dataset.headers.length} className="py-6 text-center text-[#64748B]">No rows match filter.</td></tr>
            ) : (
              filteredRows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="py-2.5 pr-4 text-[#475569]">{String(cell)}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </AdminCard>
    </AdminShell>
  );
}
