"use client";

import { useState } from "react";
import { Check, Download, Receipt } from "lucide-react";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { formatINR } from "@/lib/utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AdminPayment } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro, AdminKpi, ConfirmReasonModal } from "@/components/admin/admin-primitives";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminPaymentsPage() {
  const { payments, teams, eventConfig, reconcilePayment, approveRefund, simulatePaymentReceived } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [receipt, setReceipt] = useState<AdminPayment | null>(null);
  const [refundTarget, setRefundTarget] = useState<string | null>(null);

  const expectedTotal = teams.filter((t) => t.shortlistStatus === "Shortlisted").length * eventConfig.offlineFeeINR;
  const collected = payments.filter((p) => p.status === "successful").reduce((s, p) => s + p.amountINR, 0);
  const refunded = payments.filter((p) => p.status === "refunded").reduce((s, p) => s + p.amountINR, 0);
  const outstanding = Math.max(0, expectedTotal - collected);

  const exportCsv = () => {
    exportRowsToCsv(
      "HWD2027-DEMO-Payments.csv",
      ["Txn ID", "Team", "Amount INR", "Method", "Status", "Reconciled", "Receipt"],
      payments.map((p) => [p.id, p.teamName, p.amountINR, p.method, p.status, p.reconciled ? "Yes" : "No", p.receiptId])
    );
    showToast({ title: "Transactions exported" });
  };

  return (
    <AdminShell pageTitle="Payment Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Payments" }]}>
      <AdminIntro
        eyebrow="Revenue Reconciliation"
        title="Payments & Demo Receipts"
        description="Zero real payment gateway connected. All receipts carry DEMO prefixes and zero sensitive card/UPI credentials are stored."
        actions={<Button variant="outline" size="sm" onClick={exportCsv}><Download className="h-3.5 w-3.5" />Export CSV</Button>}
      />
      <AdminBanner message="Simulated financial tracking only — no real money transferred." />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <AdminKpi label="Expected Collection" value={formatINR(expectedTotal)} hint="Shortlisted × ₹1,600" accent="#CBD5E1" />
        <AdminKpi label="Collected (Demo)" value={formatINR(collected)} accent="#1D4ED8" />
        <AdminKpi label="Outstanding" value={formatINR(outstanding)} accent="#F97316" />
        <AdminKpi label="Refunded (Demo)" value={formatINR(refunded)} accent="#EF4444" />
      </div>

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[780px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="py-2">Txn ID</th><th className="py-2">Team</th><th className="py-2">Amount</th><th className="py-2">Status</th><th className="py-2">Reconciled</th><th className="py-2 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="py-3 font-mono text-[#C2410C]">{p.id}</td>
                <td className="py-3">{p.teamName}</td>
                <td className="py-3 font-mono text-[#0F172A]">{formatINR(p.amountINR)}</td>
                <td className="py-3"><AdminBadge label={p.status.replace("_", " ")} /></td>
                <td className="py-3"><AdminBadge label={p.reconciled ? "Reconciled" : "Pending"} /></td>
                <td className="py-3 text-right">
                  <div className="inline-flex gap-1.5">
                    {p.status === "pending" ? (
                      <Button size="sm" variant="outline" onClick={() => { simulatePaymentReceived(p.teamId); showToast({ title: `Simulated payment for ${p.teamName}` }); }}>Mark Paid</Button>
                    ) : null}
                    {!p.reconciled ? (
                      <Button size="sm" variant="outline" onClick={() => reconcilePayment(p.id)}><Check className="h-3.5 w-3.5 text-[#1D4ED8]" />Reconcile</Button>
                    ) : null}
                    <Button size="sm" variant="outline" onClick={() => setReceipt(p)}><Receipt className="h-3.5 w-3.5" /></Button>
                    {p.status === "successful" ? (
                      <Button size="sm" variant="outline" className="text-[#DC2626]" onClick={() => setRefundTarget(p.id)}>Refund</Button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <Modal open={Boolean(receipt)} onOpenChange={(o) => !o && setReceipt(null)} title="DEMO Payment Receipt" description={receipt?.receiptId ?? ""}>
        {receipt ? (
          <div className="space-y-2 rounded-lg border border-dashed border-[#FED7AA] bg-white p-4 text-xs">
            <p className="font-mono text-[#C2410C]">WATERMARK: DEMO ONLY — NOT A TAX INVOICE</p>
            <p>Team: {receipt.teamName} ({receipt.teamId})</p>
            <p>Amount: {formatINR(receipt.amountINR)}</p>
            <p>Recorded: {receipt.timestamp}</p>
          </div>
        ) : null}
      </Modal>

      <ConfirmReasonModal
        open={Boolean(refundTarget)}
        onOpenChange={(o) => !o && setRefundTarget(null)}
        title="Approve Demo Refund?"
        description="Simulates refund transition locally and logs the reason."
        confirmLabel="Approve Refund"
        destructive
        onConfirm={(reason) => {
          if (refundTarget) approveRefund(refundTarget, reason);
          setRefundTarget(null);
          showToast({ title: "Demo refund approved" });
        }}
      />
    </AdminShell>
  );
}
