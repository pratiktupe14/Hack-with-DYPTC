"use client";

import { useMemo, useState } from "react";
import { Check, Download, Eye, Printer, Search, X } from "lucide-react";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AdminRegistration } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  AdminBadge,
  AdminBanner,
  AdminCard,
  AdminIntro,
  ConfirmReasonModal,
} from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminRegistrationsPage() {
  const { registrations, updateRegistrationStatus, bulkApproveRegistrations } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showStateCol, setShowStateCol] = useState(true);
  const [viewReg, setViewReg] = useState<AdminRegistration | null>(null);
  const [rejectTarget, setRejectTarget] = useState<AdminRegistration | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return registrations.filter((r) => {
      if (statusFilter !== "All" && r.status !== statusFilter) return false;
      if (q && !`${r.id} ${r.teamName} ${r.leaderName} ${r.college} ${r.state}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [registrations, query, statusFilter]);

  const toggleSelect = (id: string) =>
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const exportCsv = () => {
    exportRowsToCsv(
      "HWD2027-DEMO-Registrations.csv",
      ["Reg ID", "Team", "Leader", "College", "State", "Size", "Date", "Status", "Payment"],
      filtered.map((r) => [r.id, r.teamName, r.leaderName, r.college, r.state, r.teamSize, r.registeredAt, r.status, r.paymentStatus])
    );
    showToast({ title: `Exported ${filtered.length} registration rows (formula-safe CSV)` });
  };

  return (
    <AdminShell pageTitle="Registrations" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Registrations" }]}>
      <AdminIntro
        eyebrow="Operations Ledger"
        title="Registration Management"
        description="Approving or rejecting DEMO-REG-2027-0407 propagates directly into the Participant Dashboard."
        actions={
          <div className="flex flex-wrap gap-2 print:hidden">
            {selectedIds.length > 0 ? (
              <Button type="button" size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => { bulkApproveRegistrations(selectedIds); setSelectedIds([]); showToast({ title: `Approved ${selectedIds.length} registrations` }); }}>
                Bulk Approve ({selectedIds.length})
              </Button>
            ) : null}
            <Button type="button" variant="outline" size="sm" onClick={() => setShowStateCol((v) => !v)}>
              {showStateCol ? "Hide State" : "Show State"}
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={exportCsv}>
              <Download className="h-3.5 w-3.5" />Export CSV
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5" />Print
            </Button>
          </div>
        }
      />
      <AdminBanner />

      <AdminCard className="flex flex-col gap-3 p-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ID, team, leader, college, state..." className="pl-9" />
        </div>
        <select aria-label="Filter registration status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-10 rounded-md border border-input bg-white px-3 text-sm text-[#0F172A]">
          {["All", "Draft", "Submitted", "Under Review", "Approved", "Rejected", "Changes Requested"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </AdminCard>

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[820px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr>
              <th className="py-2 pr-2"><input type="checkbox" aria-label="Select all" checked={filtered.length > 0 && selectedIds.length === filtered.length} onChange={(e) => setSelectedIds(e.target.checked ? filtered.map((r) => r.id) : [])} /></th>
              <th className="py-2">Reg ID</th>
              <th className="py-2">Team</th>
              <th className="py-2">Leader</th>
              <th className="py-2">College</th>
              {showStateCol ? <th className="py-2">State</th> : null}
              <th className="py-2">Size</th>
              <th className="py-2">Status</th>
              <th className="py-2">Payment</th>
              <th className="py-2 text-right print:hidden">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-white/[0.02]">
                <td className="py-3 pr-2"><input type="checkbox" aria-label={`Select ${r.id}`} checked={selectedIds.includes(r.id)} onChange={() => toggleSelect(r.id)} /></td>
                <td className="py-3 font-mono text-[#C2410C]">{r.id}</td>
                <td className="py-3 font-medium text-[#0F172A]">{r.teamName}</td>
                <td className="py-3 text-[#475569]">{r.leaderName}</td>
                <td className="py-3 text-[#64748B]">{r.college}</td>
                {showStateCol ? <td className="py-3 text-[#475569]">{r.state}</td> : null}
                <td className="py-3 font-mono">{r.teamSize}</td>
                <td className="py-3"><AdminBadge label={r.status} /></td>
                <td className="py-3"><AdminBadge label={r.paymentStatus.replace("_", " ")} /></td>
                <td className="py-3 text-right print:hidden">
                  <div className="inline-flex items-center gap-1">
                    <Button type="button" variant="outline" size="sm" onClick={() => setViewReg(r)} aria-label={`View ${r.id}`}><Eye className="h-3.5 w-3.5" /></Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => { updateRegistrationStatus(r.id, "Approved", "Approved by demo admin"); showToast({ title: `${r.id} approved` }); }} aria-label={`Approve ${r.id}`}><Check className="h-3.5 w-3.5 text-[#1D4ED8]" /></Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => setRejectTarget(r)} aria-label={`Reject ${r.id}`}><X className="h-3.5 w-3.5 text-[#DC2626]" /></Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <Modal open={Boolean(viewReg)} onOpenChange={(o) => !o && setViewReg(null)} title={viewReg?.teamName ?? "Registration"} description={viewReg?.id ?? ""}>
        {viewReg ? (
          <div className="space-y-3 text-xs text-[#475569]">
            <p><strong className="text-[#C2410C]">Leader:</strong> {viewReg.leaderName}</p>
            <p><strong className="text-[#C2410C]">College:</strong> {viewReg.college}, {viewReg.state}</p>
            <p><strong className="text-[#C2410C]">Submitted:</strong> {viewReg.registeredAt}</p>
            <p><strong className="text-[#C2410C]">Review Notes:</strong> {viewReg.reviewNotes || "None"}</p>
            {viewReg.rejectionReason ? <p className="text-[#DC2626]"><strong>Rejection Reason:</strong> {viewReg.rejectionReason}</p> : null}
            <div className="flex flex-wrap gap-2 pt-2">
              <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => { updateRegistrationStatus(viewReg.id, "Approved", "Approved from modal"); setViewReg(null); }}>Approve</Button>
              <Button size="sm" variant="outline" onClick={() => { updateRegistrationStatus(viewReg.id, "Changes Requested", "Corrections requested from modal"); setViewReg(null); }}>Request Corrections</Button>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmReasonModal
        open={Boolean(rejectTarget)}
        onOpenChange={(o) => !o && setRejectTarget(null)}
        title={`Reject ${rejectTarget?.id ?? ""}?`}
        description="A rejection reason is required and recorded in Activity Logs."
        confirmLabel="Confirm Rejection"
        destructive
        onConfirm={(reason) => {
          if (rejectTarget) {
            updateRegistrationStatus(rejectTarget.id, "Rejected", reason);
            showToast({ title: `${rejectTarget.id} rejected`, variant: "error" });
          }
          setRejectTarget(null);
        }}
      />
    </AdminShell>
  );
}
