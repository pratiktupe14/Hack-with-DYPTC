"use client";

import { useState } from "react";
import { CheckCircle2, ShieldAlert } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";

export default function JudgeConflictsPage() {
  const {
    teams,
    judges,
    coiDeclarations,
    judgePreferences,
    juryGovernance,
    declareCoi,
    resolveCoi,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const judgeId = judgePreferences.activeJudgeId;
  const [teamId, setTeamId] = useState(teams[0]?.id ?? "");
  const [reason, setReason] = useState("");
  const [resolveTarget, setResolveTarget] = useState<{ id: string; mode: "Cleared" | "Withdrawn" } | null>(null);

  const activeCount = coiDeclarations.filter((c) => c.status === "Active").length;
  const myActive = coiDeclarations.filter((c) => c.judgeId === judgeId && c.status === "Active").length;

  return (
    <JudgeShell
      pageTitle="COI Manager"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "COI Manager" }]}
    >
      <JudgeIntro
        eyebrow="Neutrality Governance"
        title="Conflict of Interest (COI) Manager"
        description="Declare any institutional, mentoring, or personal overlap with participating teams. Active COI declarations immediately lock scoring controls and alert Admin Command."
      />
      <JudgeBanner />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <JudgeKpi label="Total Active COI" value={activeCount} tone={activeCount > 0 ? "crimson" : "silver"} />
        <JudgeKpi label="My Active Recusals" value={myActive} tone={myActive > 0 ? "crimson" : "white"} />
        <JudgeKpi label="Total Declarations" value={coiDeclarations.length} />
      </div>

      <JudgeCard accent="crimson" className="space-y-4 p-5">
        <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-[#F4F4F5]">
          <ShieldAlert className="h-4 w-4 text-[#EF4444]" />
          Declare New Conflict of Interest ({judgeId})
        </h3>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <select
            aria-label="Select team for COI declaration"
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            className="h-10 rounded-lg border border-slate-400/22 bg-[#07090F] px-3 text-xs text-[#F4F4F5] md:col-span-5"
          >
            {teams.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} — {t.name} ({t.college})
              </option>
            ))}
          </select>
          <Textarea
            rows={2}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe institutional, family, mentoring, or prior collaboration overlap..."
            className="md:col-span-7"
          />
        </div>
        <Button
          size="sm"
          disabled={!teamId || reason.trim().length < 6}
          onClick={() => {
            const res = declareCoi({ judgeId, teamId, reason });
            showToast({ title: res.message, variant: res.ok ? "default" : "error" });
            if (res.ok) setReason("");
          }}
          className="bg-[#DC2626] text-white hover:bg-[#B91C1C]"
        >
          Declare COI &amp; Block Scoring
        </Button>
      </JudgeCard>

      <JudgeCard className="overflow-x-auto p-5">
        <h3 className="mb-3 font-heading text-sm font-semibold text-[#F4F4F5]">
          COI Declaration Register
        </h3>
        {coiDeclarations.length === 0 ? (
          <p className="text-xs text-[#94A3B8]">No COI declarations recorded.</p>
        ) : (
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="border-b border-slate-400/15 font-mono text-[10px] text-[#94A3B8] uppercase">
              <tr>
                <th className="py-2">COI ID</th>
                <th className="py-2">Judge</th>
                <th className="py-2">Team</th>
                <th className="py-2">Reason</th>
                <th className="py-2">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {coiDeclarations.map((c) => {
                const j = judges.find((x) => x.id === c.judgeId);
                const t = teams.find((x) => x.id === c.teamId);
                return (
                  <tr key={c.id}>
                    <td className="py-3 font-mono text-[#EF4444]">{c.id}</td>
                    <td className="py-3">{j?.id ?? c.judgeId}</td>
                    <td className="py-3">
                      <span className="font-medium text-[#F4F4F5]">{t?.name ?? c.teamId}</span>
                      <span className="block font-mono text-[10px] text-[#94A3B8]">{c.teamId}</span>
                    </td>
                    <td className="max-w-xs py-3 text-[#CBD5E1]">{c.reason}</td>
                    <td className="py-3">
                      <JudgeBadge label={c.status === "Active" ? "Active COI" : c.status} />
                    </td>
                    <td className="py-3">
                      {c.status === "Active" ? (
                        <div className="flex flex-wrap gap-1.5">
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={!juryGovernance.allowJudgeCoiSelfClear}
                            onClick={() => setResolveTarget({ id: c.id, mode: "Cleared" })}
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {juryGovernance.allowJudgeCoiSelfClear ? "Clear" : "Admin Only"}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setResolveTarget({ id: c.id, mode: "Withdrawn" })}
                          >
                            Withdraw
                          </Button>
                        </div>
                      ) : (
                        <span className="font-mono text-[10px] text-[#94A3B8]">{c.declaredAt}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </JudgeCard>

      <JudgeReasonModal
        open={Boolean(resolveTarget)}
        onOpenChange={(open) => !open && setResolveTarget(null)}
        title={resolveTarget?.mode === "Cleared" ? "Clear COI Declaration" : "Withdraw COI Declaration"}
        description="This unblocks scoring and records an entry inside Admin Activity Logs."
        placeholder="Reason for clearing/withdrawing conflict..."
        confirmLabel={`Confirm ${resolveTarget?.mode ?? ""}`}
        onConfirm={(resReason) => {
          if (!resolveTarget) return;
          resolveCoi(resolveTarget.id, resolveTarget.mode, resReason);
          showToast({ title: `COI ${resolveTarget.mode.toLowerCase()} & logged` });
        }}
      />
    </JudgeShell>
  );
}
