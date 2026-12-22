"use client";

import { useState } from "react";
import { Lock, Unlock } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
  JudgeKpi,
  JudgeReasonModal,
} from "@/components/judge/judge-primitives";
import { Button } from "@/components/ui/button";

export default function JudgeLocksPage() {
  const {
    evaluations,
    teams,
    lockEvaluation,
    requestEvaluationReopen,
    reopenEvaluation,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [modalState, setModalState] = useState<{
    evalId: string;
    mode: "request" | "approve";
  } | null>(null);

  const locked = evaluations.filter((e) => e.status === "Locked").length;
  const requested = evaluations.filter((e) => e.status === "Reopen Requested").length;
  const editable = evaluations.filter((e) => !e.status || e.status === "Draft" || e.status === "Submitted").length;

  return (
    <JudgeShell
      pageTitle="Locks & Reopening"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Locks & Reopening" }]}
    >
      <JudgeIntro
        eyebrow="Score Integrity"
        title="Evaluation Locking &amp; Reopening"
        description="Lock finalized scores to prevent accidental edits, raise justified reopen requests, and sync unlock approvals with Admin Evaluation Command."
      />
      <JudgeBanner />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <JudgeKpi label="Locked" value={locked} tone="white" />
        <JudgeKpi label="Reopen Requested" value={requested} tone={requested > 0 ? "crimson" : "silver"} />
        <JudgeKpi label="Editable (Draft / Sub)" value={editable} />
      </div>

      <JudgeCard className="overflow-x-auto p-5">
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead className="border-b border-slate-400/15 font-mono text-[10px] text-[#94A3B8] uppercase">
            <tr>
              <th className="py-2">Eval ID</th>
              <th className="py-2">Round</th>
              <th className="py-2">Team / Judge</th>
              <th className="py-2">Score</th>
              <th className="py-2">Status</th>
              <th className="py-2">Reason / Lock Time</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {evaluations.map((ev) => {
              const teamName = teams.find((t) => t.id === ev.teamId)?.name ?? ev.teamId;
              const status = ev.status ?? "Submitted";
              return (
                <tr key={ev.id}>
                  <td className="py-3 font-mono text-[#EF4444]">{ev.id}</td>
                  <td className="py-3 font-mono uppercase">{ev.round ?? "online"}</td>
                  <td className="py-3">
                    <span className="font-medium text-[#F4F4F5]">{teamName}</span>
                    <span className="block font-mono text-[10px] text-[#94A3B8]">{ev.judgeId}</span>
                  </td>
                  <td className="py-3 font-mono font-bold text-[#F4F4F5]">
                    {ev.conflictOfInterest ? "COI" : `${ev.total} / 100`}
                  </td>
                  <td className="py-3">
                    <JudgeBadge label={status} />
                  </td>
                  <td className="max-w-[200px] py-3 text-[11px] text-[#94A3B8]">
                    {ev.reopenReason
                      ? `Req: ${ev.reopenReason}`
                      : ev.lockedAt
                        ? `Locked ${ev.lockedAt}`
                        : "Open"}
                  </td>
                  <td className="py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {status !== "Locked" && status !== "Reopen Requested" ? (
                        <Button
                          size="sm"
                          onClick={() => {
                            lockEvaluation(ev.id);
                            showToast({ title: `${ev.id} locked` });
                          }}
                          className="bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                        >
                          <Lock className="h-3 w-3" />
                          Lock
                        </Button>
                      ) : null}
                      {status === "Locked" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setModalState({ evalId: ev.id, mode: "request" })}
                        >
                          <Unlock className="h-3 w-3" />
                          Request Reopen
                        </Button>
                      ) : null}
                      {status === "Reopen Requested" || status === "Locked" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-slate-300/35"
                          onClick={() => setModalState({ evalId: ev.id, mode: "approve" })}
                        >
                          Approve Unlock (Admin Sync)
                        </Button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </JudgeCard>

      <JudgeReasonModal
        open={Boolean(modalState)}
        onOpenChange={(open) => !open && setModalState(null)}
        title={
          modalState?.mode === "request"
            ? "Request Evaluation Reopen"
            : "Approve Reopen (Simulated Admin Sync)"
        }
        description={`Applies to ${modalState?.evalId ?? ""}. Logged inside shared Activity Logs.`}
        placeholder="State the justification for reopening this locked score..."
        confirmLabel={modalState?.mode === "request" ? "Send Request" : "Unlock to Draft"}
        destructive={modalState?.mode === "approve"}
        onConfirm={(reason) => {
          if (!modalState) return;
          if (modalState.mode === "request") {
            requestEvaluationReopen(modalState.evalId, reason);
            showToast({ title: "Reopen request logged for Admin" });
          } else {
            reopenEvaluation(modalState.evalId, reason);
            showToast({ title: "Evaluation unlocked to Draft" });
          }
        }}
      />
    </JudgeShell>
  );
}
