"use client";

import { useState } from "react";
import { CreditCard, Printer, Receipt, RotateCcw, ShieldCheck } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { formatINR } from "@/lib/utils";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  LockedModuleCard,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Modal } from "@/components/ui/modal";

export default function ParticipantPaymentPage() {
  const {
    team,
    profile,
    shortlistState,
    payment,
    initiateDemoPayment,
    failDemoPayment,
    requestDemoRefund,
  } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [receiptOpen, setReceiptOpen] = useState(false);
  const [refundOpen, setRefundOpen] = useState(false);
  const [refundReason, setRefundReason] = useState("");
  const [processing, setProcessing] = useState(false);

  const simulateSuccess = () => {
    setProcessing(true);
    window.setTimeout(() => {
      initiateDemoPayment();
      setProcessing(false);
      showToast({
        title: "DEMO Payment Recorded",
        description: "Simulated locally only — zero real money was charged.",
      });
    }, 500);
  };

  const simulateFail = () => {
    failDemoPayment();
    showToast({
      title: "DEMO Payment Failure Simulated",
      description: "Retry anytime in this frontend sandbox.",
      variant: "error",
    });
  };

  return (
    <ParticipantShell
      pageTitle="Payment Management"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Payment" },
      ]}
    >
      <PageIntro
        eyebrow="Round 2 Fee Workflow"
        title="Payment Management"
        description={`Online Preliminary: ${EVENT_CONFIG.fees.onlineLabel}. Offline Grand Finale: ${EVENT_CONFIG.fees.offlineLabel}.`}
      />

      <DemoNoticeBanner
        message="ZERO real payment gateway active. Do NOT enter card numbers, CVVs, UPI PINs, or bank credentials anywhere on this demo screen."
      />

      {shortlistState !== "shortlisted" ? (
        <LockedModuleCard
          title="Payment Not Eligible Yet"
          description="Offline Grand Finale fee payment unlocks exclusively for teams shortlisted for Round 2."
          ctaLabel="Check Shortlisting Status"
          ctaHref="/dashboard/shortlisting"
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CmdCard accent={payment.state === "successful" ? "cyan" : "gold"} className="space-y-5 p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] text-[#A5AECB] uppercase">Offline Participation Fee (Proposed)</p>
                  <p className="font-display text-3xl font-black text-[#FFC96C]">
                    {formatINR(EVENT_CONFIG.fees.offlineAmountINR)}
                  </p>
                </div>
                <StagePill status={processing ? "Processing" : payment.state.replace("_", " ")} />
              </div>

              <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                <div className="rounded-lg border border-white/10 bg-[#080A20] p-3">
                  <p className="text-[#A5AECB]">Team</p>
                  <p className="mt-0.5 font-heading font-semibold text-[#F4F4F5]">{team?.name ?? "Demo Team"}</p>
                  <p className="font-mono text-[10px] text-[#FFC96C]">{team?.id}</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#080A20] p-3">
                  <p className="text-[#A5AECB]">Payer (Demo)</p>
                  <p className="mt-0.5 font-heading font-semibold text-[#F4F4F5]">{profile.fullName}</p>
                  <p className="font-mono text-[10px] text-[#A5AECB]">{profile.email}</p>
                </div>
              </div>

              <div className="space-y-2 rounded-lg border border-white/10 bg-[#080A20] p-4 text-xs">
                <div className="flex justify-between text-[#D8DCE8]">
                  <span>Round 1 Online Preliminary</span>
                  <span className="font-mono">{EVENT_CONFIG.fees.onlineLabel}</span>
                </div>
                <div className="flex justify-between text-[#D8DCE8]">
                  <span>Round 2 Offline Grand Finale (per team)</span>
                  <span className="font-mono">{formatINR(EVENT_CONFIG.fees.offlineAmountINR)}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2 font-semibold text-[#F4F4F5]">
                  <span>Total (Simulated Demo Amount)</span>
                  <span className="font-mono text-[#FFC96C]">{formatINR(EVENT_CONFIG.fees.offlineAmountINR)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {payment.state === "successful" ? (
                  <>
                    <Button type="button" onClick={() => setReceiptOpen(true)} className="bg-[#2563EB] hover:bg-[#1D4ED8]">
                      <Receipt className="h-4 w-4" aria-hidden="true" />
                      View Demo Receipt
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setRefundOpen(true)}>
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Request Demo Refund
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      type="button"
                      disabled={processing || payment.state === "refund_requested"}
                      onClick={simulateSuccess}
                      className="bg-[#2563EB] hover:bg-[#1D4ED8]"
                    >
                      <CreditCard className="h-4 w-4" aria-hidden="true" />
                      {processing ? "Simulating…" : "Simulate Successful Payment (DEMO)"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={processing}
                      onClick={simulateFail}
                      className="border-[#B91C1C]/45 text-red-300 hover:bg-[#B91C1C]/20"
                    >
                      Simulate Failed Attempt
                    </Button>
                  </>
                )}
              </div>
            </CmdCard>

            <CmdCard accent="neutral" className="space-y-4 p-6 lg:col-span-5">
              <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-[#F4F4F5]">
                <ShieldCheck className="h-4 w-4 text-[#00D4FF]" />
                Payment Instructions
              </h3>
              <ul className="space-y-2 text-xs leading-relaxed text-[#A5AECB]">
                <li>• Live gateway integration (e.g., Razorpay/verified merchant) is deferred until backend approval.</li>
                <li>• Official refund policy rules remain draft/pending under <span className="text-[#F4F4F5]">/refund-policy</span>.</li>
                <li>• Receipt IDs generated here carry the <span className="font-mono text-[#FFC96C]">DEMO-</span> prefix and are not valid financial receipts.</li>
              </ul>
            </CmdCard>
          </div>

          <CmdCard accent="neutral" className="p-6">
            <h3 className="mb-3 font-heading text-base font-semibold text-[#F4F4F5]">
              Transaction History (Demo)
            </h3>
            {payment.transactions.length === 0 ? (
              <p className="text-xs text-[#A5AECB]">No simulated transactions yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-xs">
                  <thead className="border-b border-white/10 font-mono text-[10px] text-[#A5AECB] uppercase">
                    <tr>
                      <th className="py-2">Txn ID</th>
                      <th className="py-2">Date</th>
                      <th className="py-2">Amount</th>
                      <th className="py-2">Method</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {payment.transactions.map((t) => (
                      <tr key={t.id}>
                        <td className="py-2.5 font-mono text-[#FFC96C]">{t.id}</td>
                        <td className="py-2.5 text-[#A5AECB]">{t.date}</td>
                        <td className="py-2.5 font-mono text-[#F4F4F5]">{formatINR(t.amountINR)}</td>
                        <td className="py-2.5 text-[#D8DCE8]">{t.methodLabel}</td>
                        <td className="py-2.5"><StagePill status={t.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CmdCard>
        </div>
      )}

      <Modal
        open={receiptOpen}
        onOpenChange={setReceiptOpen}
        title="DEMO Payment Receipt — NOT OFFICIAL"
        description={`Receipt ID: ${payment.receiptId ?? "—"}`}
      >
        <div className="space-y-3 rounded-lg border border-dashed border-[#FFC96C]/45 bg-[#080A20] p-4 text-xs">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#FFC96C] uppercase">
            Watermark: DEMO SIMULATION ONLY
          </p>
          <p><strong className="text-[#A5AECB]">Team:</strong> {team?.name} ({team?.id})</p>
          <p><strong className="text-[#A5AECB]">Amount:</strong> {formatINR(payment.amountINR)}</p>
          <p><strong className="text-[#A5AECB]">Recorded:</strong> {payment.paidAt ?? "—"}</p>
          <Button type="button" variant="outline" size="sm" onClick={() => window.print()} className="mt-2">
            <Printer className="h-3.5 w-3.5" />
            Print Demo Receipt
          </Button>
        </div>
      </Modal>

      <Modal
        open={refundOpen}
        onOpenChange={setRefundOpen}
        title="Request Simulated Refund"
        description="Draft refund policy applies once officially finalized."
      >
        <div className="space-y-3">
          <Textarea
            value={refundReason}
            onChange={(e) => setRefundReason(e.target.value)}
            placeholder="Reason for demo refund request..."
            rows={3}
          />
          <Button
            type="button"
            disabled={!refundReason.trim()}
            onClick={() => {
              requestDemoRefund(refundReason);
              setRefundOpen(false);
              setRefundReason("");
              showToast({ title: "Demo refund request recorded" });
            }}
            className="w-full bg-[#2563EB]"
          >
            Submit Demo Refund Request
          </Button>
        </div>
      </Modal>
    </ParticipantShell>
  );
}
