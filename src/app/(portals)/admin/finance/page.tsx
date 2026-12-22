"use client";

import { useState } from "react";
import { Check, Download, Plus, Trash2, X } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { formatINR } from "@/lib/utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { FinanceEntry } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro, AdminKpi } from "@/components/admin/admin-primitives";
import { MGMT_TOOLTIP_STYLE } from "@/components/management/management-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminFinancePage() {
  const {
    financeEntries,
    expenseRequests,
    adminProfile,
    payments,
    sponsors,
    upsertFinanceEntry,
    approveFinanceEntry,
    deleteFinanceEntry,
    reviewExpenseRequest,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("Hospitality");
  const [label, setLabel] = useState("");
  const [plannedINR, setPlannedINR] = useState(0);
  const [actualINR, setActualINR] = useState(0);

  const regReceived = payments.filter((p) => p.status === "successful").reduce((s, p) => s + p.amountINR, 0);
  const sponsorProposed = sponsors.reduce((s, x) => s + x.proposedAmountINR, 0);
  const sponsorConfirmed = sponsors.reduce((s, x) => s + x.confirmedAmountINR, 0);
  const sponsorReceived = sponsors.reduce((s, x) => s + x.receivedAmountINR, 0);
  const manualIncome = financeEntries.filter((f) => f.kind === "income").reduce((s, f) => s + f.actualINR, 0);
  const totalCashIn = regReceived + sponsorReceived + manualIncome;
  const totalPlannedExp = financeEntries.filter((f) => f.kind === "expense").reduce((s, f) => s + f.plannedINR, 0);
  const totalPaidExp = financeEntries.filter((f) => f.kind === "expense").reduce((s, f) => s + f.actualINR, 0);
  const net = totalCashIn - totalPaidExp;

  const chartData = [
    { name: "Reg Cash", amount: regReceived },
    { name: "Spn Cash", amount: sponsorReceived },
    { name: "Manual Inc", amount: manualIncome },
    { name: "Paid Exp", amount: totalPaidExp },
    { name: "Planned Exp", amount: totalPlannedExp },
  ];

  const handleAdd = () => {
    if (!label.trim()) return;
    const entry: FinanceEntry = {
      id: `FIN-${Date.now().toString().slice(-5)}`,
      kind,
      category,
      label: label.trim(),
      plannedINR,
      actualINR,
      status: actualINR > 0 ? (kind === "income" ? "Received" : "Paid") : "Proposed",
      date: new Date().toISOString().slice(0, 10),
      invoiceRef: `DEMO-${Date.now().toString().slice(-4)}`,
      approved: false,
      sourceModule: "manual",
    };
    upsertFinanceEntry(entry);
    setOpen(false);
    setLabel("");
    setPlannedINR(0);
    setActualINR(0);
    showToast({ title: "Finance entry added locally" });
  };

  return (
    <AdminShell pageTitle="Finance & Budget" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Finance" }]}>
      <AdminIntro
        eyebrow="Budget Ledger (INR)"
        title="Finance & Budget Management"
        description="Proposed, confirmed, received cash, in-kind sponsorships, and Organizer expense requests stay strictly separated with zero double counting."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-[10px] border-[#1D4ED8]/30 text-[#1D4ED8] hover:bg-[#EFF6FF]"
              onClick={() =>
                exportRowsToCsv(
                  "HWD2027-DEMO-Finance.csv",
                  ["ID", "Kind", "Category", "Label", "Planned", "Actual", "Status"],
                  financeEntries.map((f) => [f.id, f.kind, f.category, f.label, f.plannedINR, f.actualINR, f.status])
                )
              }
            >
              <Download className="h-3.5 w-3.5" />Export CSV
            </Button>
            <Button size="sm" className="rounded-[10px] bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}>
              <Plus className="h-3.5 w-3.5" />Add Entry
            </Button>
          </div>
        }
      />
      <AdminBanner />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <AdminKpi label="Received Cash" value={formatINR(totalCashIn)} hint={`Reg ${formatINR(regReceived)} + Spn ${formatINR(sponsorReceived)}`} />
        <AdminKpi label="Sponsor Proposed" value={formatINR(sponsorProposed)} hint="Not counted as cash" accent="#F97316" />
        <AdminKpi label="Sponsor Confirmed" value={formatINR(sponsorConfirmed)} hint="Unpaid commitment" />
        <AdminKpi label="Paid Expenses" value={formatINR(totalPaidExp)} hint={`Planned: ${formatINR(totalPlannedExp)}`} accent="#DC2626" />
        <AdminKpi label={net >= 0 ? "Cash Surplus" : "Cash Deficit"} value={formatINR(net)} accent={net >= 0 ? "#1D4ED8" : "#DC2626"} />
      </div>

      {/* Synced Organizer Expense Requests Queue */}
      <AdminCard className="overflow-x-auto p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="mgmt-heading text-sm">Organizer Expense Requests (Synced)</h3>
          <AdminBadge label={`${expenseRequests.length} Request(s)`} />
        </div>
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10px] font-semibold tracking-wider text-[#475569] uppercase">
            <tr>
              <th className="px-3 py-2.5">ID</th>
              <th className="px-3 py-2.5">Committee &amp; Item</th>
              <th className="px-3 py-2.5">Requested By</th>
              <th className="px-3 py-2.5">Amount</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5 text-right">Review</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {expenseRequests.map((req) => (
              <tr key={req.id} className="hover:bg-[#F8FAFC]">
                <td className="px-3 py-3 font-mono font-semibold text-[#1D4ED8]">{req.id}</td>
                <td className="px-3 py-3">
                  <p className="font-semibold text-[#0F172A]">{req.description}</p>
                  <p className="text-[11px] text-[#64748B]">{req.committee} · Vendor: {req.vendor}</p>
                </td>
                <td className="px-3 py-3 text-[#475569]">{req.requestedBy}</td>
                <td className="px-3 py-3 font-mono font-semibold text-[#C2410C]">{formatINR(req.requestedAmountINR)}</td>
                <td className="px-3 py-3"><AdminBadge label={req.status} /></td>
                <td className="px-3 py-3 text-right">
                  {req.status === "Submitted" || req.status === "Under Review" ? (
                    <div className="inline-flex gap-1.5">
                      <Button
                        size="sm"
                        className="h-8 rounded-lg bg-[#1D4ED8] px-2.5 text-[11px] text-white hover:bg-[#1E3A8A]"
                        onClick={() => {
                          const res = reviewExpenseRequest(req.id, "Approved", req.requestedAmountINR, adminProfile.fullName, "Approved by Admin Finance");
                          showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                        }}
                      >
                        <Check className="h-3.5 w-3.5" />Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 rounded-lg border-[#FECACA] px-2.5 text-[11px] text-[#DC2626] hover:bg-[#FEF2F2]"
                        onClick={() => {
                          const res = reviewExpenseRequest(req.id, "Rejected", 0, adminProfile.fullName, "Rejected by Admin Finance");
                          showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                        }}
                      >
                        <X className="h-3.5 w-3.5" />Reject
                      </Button>
                    </div>
                  ) : req.status === "Approved" ? (
                    <Button
                      size="sm"
                      className="h-8 rounded-lg bg-[#F97316] px-2.5 text-[11px] text-white hover:bg-[#C2410C]"
                      onClick={() => {
                        const res = reviewExpenseRequest(req.id, "Paid", req.approvedAmountINR || req.requestedAmountINR, adminProfile.fullName, "Marked paid (Demo)");
                        showToast({ title: res.message });
                      }}
                    >
                      Mark Paid
                    </Button>
                  ) : (
                    <span className="text-[11px] text-[#64748B]">{req.reviewedBy ?? "Reviewed"}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <AdminCard className="p-5">
        <h3 className="mgmt-heading mb-3 text-sm">Revenue vs Expenses Snapshot (₹)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
            <YAxis stroke="#64748B" fontSize={10} />
            <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
            <Bar dataKey="amount" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </AdminCard>

      <AdminCard className="overflow-x-auto p-5">
        <h3 className="mgmt-heading mb-3 text-sm">Budget Ledger Entries</h3>
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10px] font-semibold tracking-wider text-[#475569] uppercase">
            <tr>
              <th className="px-3 py-2.5">Label</th>
              <th className="px-3 py-2.5">Kind</th>
              <th className="px-3 py-2.5">Category</th>
              <th className="px-3 py-2.5">Planned</th>
              <th className="px-3 py-2.5">Actual</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {financeEntries.map((f) => (
              <tr key={f.id} className="hover:bg-[#F8FAFC]">
                <td className="px-3 py-3 font-medium text-[#0F172A]">{f.label}</td>
                <td className="px-3 py-3 font-mono text-[10px] text-[#475569] uppercase">{f.kind}</td>
                <td className="px-3 py-3 text-[#64748B]">{f.category}</td>
                <td className="px-3 py-3 font-mono text-[#0F172A]">{formatINR(f.plannedINR)}</td>
                <td className="px-3 py-3 font-mono font-semibold text-[#C2410C]">{formatINR(f.actualINR)}</td>
                <td className="px-3 py-3"><AdminBadge label={f.approved ? "Approved" : f.status} /></td>
                <td className="px-3 py-3 text-right">
                  <div className="inline-flex gap-1">
                    {!f.approved ? (
                      <Button size="sm" variant="outline" onClick={() => approveFinanceEntry(f.id)}>
                        <Check className="h-3.5 w-3.5 text-[#15803D]" />
                      </Button>
                    ) : null}
                    <Button size="sm" variant="outline" onClick={() => deleteFinanceEntry(f.id)}>
                      <Trash2 className="h-3.5 w-3.5 text-[#DC2626]" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <Modal open={open} onOpenChange={setOpen} title="Add Finance Ledger Entry">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <select value={kind} onChange={(e) => setKind(e.target.value as "income" | "expense")} className="h-9 rounded-[10px] border border-[#CBD5E1] bg-white px-2 text-xs text-[#0F172A]">
              <option value="expense">Expense</option>
              <option value="income">Manual Income</option>
            </select>
            <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
          </div>
          <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Description *" />
          <div className="grid grid-cols-2 gap-2">
            <Input type="number" value={plannedINR} onChange={(e) => setPlannedINR(Number(e.target.value))} placeholder="Planned ₹" />
            <Input type="number" value={actualINR} onChange={(e) => setActualINR(Number(e.target.value))} placeholder="Actual ₹" />
          </div>
          <Button className="w-full rounded-[10px] bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" disabled={!label.trim()} onClick={handleAdd}>
            Save Entry
          </Button>
        </div>
      </Modal>
    </AdminShell>
  );
}
