"use client";

import { useState } from "react";
import { Plus, Receipt } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementMetricCard,
  ManagementModal,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerExpensesPage() {
  const {
    expenseRequests,
    committees,
    organizerProfile,
    submitExpenseRequest,
    reviewExpenseRequest,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    committee: committees[0]?.name ?? "Operations Team",
    category: "Branding and printing",
    description: "",
    vendor: "",
    requestedAmountINR: 0,
    invoiceName: "",
  });

  const requestedTotal = expenseRequests.reduce((s, e) => s + e.requestedAmountINR, 0);
  const approvedTotal = expenseRequests
    .filter((e) => e.status === "Approved" || e.status === "Paid")
    .reduce((s, e) => s + e.approvedAmountINR, 0);

  const handleSubmit = (status: "Draft" | "Submitted") => {
    const res = submitExpenseRequest({
      ...form,
      requestedBy: organizerProfile.fullName,
      status,
      invoiceName: form.invoiceName || null,
    });
    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
    if (res.ok) {
      setOpen(false);
      setForm((p) => ({ ...p, description: "", vendor: "", requestedAmountINR: 0, invoiceName: "" }));
    }
  };

  return (
    <OrganizerShell
      pageTitle="Expense Management"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Expenses" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Department Requests (INR)
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">Expense Requests &amp; Sync</h2>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
        >
          <Plus className="h-3.5 w-3.5" />
          Submit Expense
        </button>
      </div>

      <ManagementNotification
        tone="info"
        message="Expenses sync straight to /admin/finance. Self-approval and duplicate expense submissions are strictly blocked."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ManagementMetricCard label="Total Requests" value={expenseRequests.length} icon={<Receipt className="h-4 w-4" />} tone="blue" />
        <ManagementMetricCard label="Requested Total" value={formatINR(requestedTotal)} tone="orange" />
        <ManagementMetricCard label="Approved / Paid" value={formatINR(approvedTotal)} tone="green" />
      </div>

      <ManagementCard className="overflow-x-auto p-5">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10px] font-semibold text-[#475569] uppercase">
            <tr>
              <th className="px-3 py-2.5">Expense ID</th>
              <th className="px-3 py-2.5">Committee &amp; Description</th>
              <th className="px-3 py-2.5">Vendor</th>
              <th className="px-3 py-2.5">Requested</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5">Self-Check</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {expenseRequests.map((req) => (
              <tr key={req.id} className="hover:bg-[#F8FAFC]">
                <td className="px-3 py-3 font-mono font-semibold text-[#1D4ED8]">{req.id}</td>
                <td className="px-3 py-3">
                  <p className="font-semibold text-[#0F172A]">{req.description}</p>
                  <p className="text-[11px] text-[#64748B]">{req.committee} · {req.category}</p>
                </td>
                <td className="px-3 py-3 text-[#475569]">{req.vendor || "—"}</td>
                <td className="px-3 py-3 font-mono font-semibold text-[#C2410C]">{formatINR(req.requestedAmountINR)}</td>
                <td className="px-3 py-3"><ManagementStatusBadge label={req.status} /></td>
                <td className="px-3 py-3">
                  {req.status === "Submitted" ? (
                    <button
                      type="button"
                      onClick={() => {
                        const res = reviewExpenseRequest(req.id, "Approved", req.requestedAmountINR, organizerProfile.fullName, "Self-approval test");
                        showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                      }}
                      className="cursor-pointer rounded-lg border border-[#E2E8F0] px-2 py-1 text-[10px] font-semibold text-[#475569]"
                    >
                      Attempt Approve
                    </button>
                  ) : (
                    <span className="text-[11px] text-[#64748B]">{req.reviewedBy ?? "—"}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ManagementCard>

      <ManagementModal open={open} onClose={() => setOpen(false)} title="Submit Department Expense Request">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <ManagementField label="Committee">
              <select value={form.committee} onChange={(e) => setForm({ ...form, committee: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                {committees.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </ManagementField>
            <ManagementField label="Category">
              <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
          </div>
          <ManagementField label="Description *">
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <div className="grid grid-cols-2 gap-3">
            <ManagementField label="Vendor Name">
              <input value={form.vendor} onChange={(e) => setForm({ ...form, vendor: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
            <ManagementField label="Requested Amount (₹) *">
              <input type="number" min={1} value={form.requestedAmountINR} onChange={(e) => setForm({ ...form, requestedAmountINR: Number(e.target.value) || 0 })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 font-mono text-xs" />
            </ManagementField>
          </div>
          <ManagementField label="Invoice Preview Filename (Demo)">
            <input
              type="file"
              accept=".pdf,image/*"
              onChange={(e) => setForm({ ...form, invoiceName: e.target.files?.[0]?.name ?? "" })}
              className="w-full rounded-[10px] border border-[#CBD5E1] p-1.5 text-xs"
            />
          </ManagementField>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!form.description.trim() || form.requestedAmountINR <= 0}
              onClick={() => handleSubmit("Draft")}
              className="flex-1 cursor-pointer rounded-[10px] border border-[#E2E8F0] py-2 text-xs font-semibold text-[#475569] disabled:opacity-45"
            >
              Save Draft
            </button>
            <button
              type="button"
              disabled={!form.description.trim() || form.requestedAmountINR <= 0}
              onClick={() => handleSubmit("Submitted")}
              className="flex-1 cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white disabled:opacity-45"
            >
              Submit to Admin
            </button>
          </div>
        </div>
      </ManagementModal>
    </OrganizerShell>
  );
}
