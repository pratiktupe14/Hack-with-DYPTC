"use client";

import { useMemo, useState } from "react";
import { Shuffle, Sparkles, Unlock } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function AdminEvaluationPage() {
  const {
    rubric,
    submissions,
    judges,
    evaluations,
    coiDeclarations,
    juryGovernance,
    updateRubric,
    recordEvaluation,
    autoAssignJudges,
    reopenEvaluation,
    resolveCoi,
    setFeedbackPublished,
    updateJuryGovernance,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [rubricDraft, setRubricDraft] = useState(rubric);
  const [subId, setSubId] = useState(submissions[0]?.id ?? "");
  const [judgeId, setJudgeId] = useState(judges[0]?.id ?? "");
  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(rubric.map((r) => [r.id, Math.round(r.maxMarks * 0.8)]))
  );
  const [feedback, setFeedback] = useState("");
  const [coi, setCoi] = useState(false);

  const totalWeight = rubricDraft.reduce((s, r) => s + Number(r.maxMarks || 0), 0);

  const leaderboard = useMemo(() => {
    const grouped = new Map<string, { teamName: string; teamId: string; sum: number; count: number }>();
    for (const ev of evaluations) {
      if (ev.conflictOfInterest) continue;
      const sub = submissions.find((s) => s.id === ev.submissionId);
      const curr = grouped.get(ev.teamId) ?? { teamName: sub?.teamName ?? ev.teamId, teamId: ev.teamId, sum: 0, count: 0 };
      curr.sum += ev.total;
      curr.count += 1;
      grouped.set(ev.teamId, curr);
    }
    return Array.from(grouped.values())
      .map((g) => ({ ...g, avg: Math.round((g.sum / g.count) * 10) / 10 }))
      .sort((a, b) => b.avg - a.avg);
  }, [evaluations, submissions]);

  return (
    <AdminShell pageTitle="Evaluation Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Evaluation" }]}>
      <AdminIntro
        eyebrow="Scoring & Rubric"
        title="Evaluation Management"
        description="Configure rubric weights (validated to 100 marks), auto-allocate judges, flag conflicts of interest, and view internal demo leaderboard."
        actions={
          <Button size="sm" variant="outline" onClick={() => { autoAssignJudges(); showToast({ title: "Balanced demo judge allocation applied" }); }}>
            <Shuffle className="h-3.5 w-3.5" />Auto-Assign Judges
          </Button>
        }
      />
      <AdminBanner message="Demo scores are internal simulation records only and are never published publicly." />

      {/* Phase 12: Jury Governance & Permission Locks */}
      <AdminCard className="space-y-3 p-5">
        <h3 className="mgmt-heading text-sm">Jury Governance Controls (Admin Authority)</h3>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-xs">
          {[
            { key: "allowJudgeRubricEdit" as const, label: "Allow Judges to Edit Rubrics" },
            { key: "allowJudgeFeedbackPublish" as const, label: "Allow Judges to Publish Feedback" },
            { key: "allowJudgeCoiSelfClear" as const, label: "Allow Judges to Self-Clear COI" },
          ].map((g) => (
            <label key={g.key} className="flex cursor-pointer items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[#0F172A]">
              <span className="font-medium">{g.label}</span>
              <input
                type="checkbox"
                checked={juryGovernance[g.key]}
                onChange={(e) => {
                  updateJuryGovernance({ [g.key]: e.target.checked });
                  showToast({ title: `${g.label}: ${e.target.checked ? "Enabled" : "Locked (Admin Only)"}` });
                }}
                className="h-4 w-4 accent-[#1D4ED8]"
              />
            </label>
          ))}
        </div>
        {coiDeclarations.some((c) => c.status === "Active") ? (
          <div className="flex flex-wrap gap-2 pt-1">
            {coiDeclarations.filter((c) => c.status === "Active").map((c) => (
              <Button
                key={c.id}
                size="sm"
                variant="outline"
                onClick={() => {
                  resolveCoi(c.id, "Cleared", "Cleared by Admin Governance");
                  showToast({ title: `COI ${c.id} cleared by Admin` });
                }}
              >
                Admin Clear COI ({c.judgeId} / {c.teamId})
              </Button>
            ))}
          </div>
        ) : null}
      </AdminCard>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Rubric Builder */}
        <AdminCard className="space-y-4 p-5 xl:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Rubric Builder</h3>
            <AdminBadge label={`Total: ${totalWeight} / 100`} />
          </div>
          <div className="space-y-2">
            {rubricDraft.map((crit, idx) => (
              <div key={crit.id} className="flex items-center gap-2">
                <Input
                  value={crit.label}
                  onChange={(e) => setRubricDraft((p) => p.map((c, i) => (i === idx ? { ...c, label: e.target.value } : c)))}
                  className="text-xs"
                />
                <Input
                  type="number"
                  value={crit.maxMarks}
                  onChange={(e) => setRubricDraft((p) => p.map((c, i) => (i === idx ? { ...c, maxMarks: Number(e.target.value) } : c)))}
                  className="w-20 font-mono text-xs"
                />
              </div>
            ))}
          </div>
          {totalWeight !== 100 ? (
            <p className="text-xs text-[#DC2626]">Weights must sum strictly to 100 marks.</p>
          ) : null}
          <Button
            size="sm"
            disabled={totalWeight !== 100}
            className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]"
            onClick={() => { updateRubric(rubricDraft); showToast({ title: "Rubric updated (100 marks validated)" }); }}
          >
            Save Rubric
          </Button>
        </AdminCard>

        {/* Score Entry */}
        <AdminCard accent="cyan" className="space-y-4 p-5 xl:col-span-7">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Record Demo Evaluation</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select aria-label="Submission" value={subId} onChange={(e) => setSubId(e.target.value)} className="h-9 rounded border border-input bg-white px-2.5 text-xs text-[#0F172A]">
              {submissions.map((s) => <option key={s.id} value={s.id}>{s.id} — {s.teamName}</option>)}
            </select>
            <select aria-label="Judge" value={judgeId} onChange={(e) => setJudgeId(e.target.value)} className="h-9 rounded border border-input bg-white px-2.5 text-xs text-[#0F172A]">
              {judges.map((j) => <option key={j.id} value={j.id}>{j.id} — {j.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {rubric.map((r) => (
              <label key={r.id} className="space-y-1 text-xs">
                <span className="block truncate text-[#475569]">{r.label} (/{r.maxMarks})</span>
                <Input
                  type="number"
                  min={0}
                  max={r.maxMarks}
                  value={scores[r.id] ?? 0}
                  onChange={(e) => setScores((p) => ({ ...p, [r.id]: Math.min(r.maxMarks, Math.max(0, Number(e.target.value))) }))}
                  className="font-mono text-xs"
                />
              </label>
            ))}
          </div>
          <Textarea rows={2} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Evaluator feedback..." />
          <label className="flex items-center gap-2 text-xs text-[#C2410C]">
            <input type="checkbox" checked={coi} onChange={(e) => setCoi(e.target.checked)} />
            Flag Conflict of Interest (COI)
          </label>
          <Button
            size="sm"
            className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]"
            onClick={() => {
              const sub = submissions.find((s) => s.id === subId);
              if (!sub) return;
              recordEvaluation({ submissionId: subId, teamId: sub.teamId, judgeId, scores, feedback, conflictOfInterest: coi });
              setFeedback("");
              showToast({ title: "Demo evaluation saved" });
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />Save Score (Demo)
          </Button>
        </AdminCard>
      </div>

      {/* Leaderboard */}
      <AdminCard className="overflow-x-auto p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Internal Demo Leaderboard</h3>
          <AdminBadge label={`Active COI: ${coiDeclarations.filter((c) => c.status === "Active").length}`} />
        </div>
        <table className="w-full min-w-[480px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="py-2">Rank</th><th className="py-2">Team</th><th className="py-2">Evaluations</th><th className="py-2">Avg Score</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {leaderboard.map((row, idx) => (
              <tr key={row.teamId}>
                <td className="py-2.5 font-mono text-[#C2410C]">#{idx + 1}</td>
                <td className="py-2.5 font-medium text-[#0F172A]">{row.teamName} <span className="font-mono text-[#64748B]">({row.teamId})</span></td>
                <td className="py-2.5 font-mono">{row.count}</td>
                <td className="py-2.5 font-bold text-[#1D4ED8]">{row.avg} / 100</td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      {/* Judge-Admin Sync Ledger */}
      <AdminCard className="overflow-x-auto p-5">
        <h3 className="mb-3 mgmt-heading text-sm font-semibold text-[#0F172A]">Judge Evaluation Status &amp; Reopen Queue</h3>
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="py-2">Eval ID</th><th className="py-2">Round</th><th className="py-2">Judge / Team</th><th className="py-2">Score</th><th className="py-2">Status</th><th className="py-2">Feedback</th><th className="py-2">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {evaluations.map((ev) => (
              <tr key={ev.id}>
                <td className="py-2.5 font-mono text-[#1D4ED8]">{ev.id}</td>
                <td className="py-2.5 font-mono uppercase text-[#475569]">{ev.round ?? "online"}</td>
                <td className="py-2.5">{ev.judgeId} · {ev.teamId}</td>
                <td className="py-2.5 font-mono font-bold text-[#0F172A]">{ev.conflictOfInterest ? "COI" : `${ev.total}/100`}</td>
                <td className="py-2.5"><AdminBadge label={ev.status ?? "Submitted"} /></td>
                <td className="py-2.5"><AdminBadge label={ev.feedbackPublished ? "Published" : "Private"} /></td>
                <td className="py-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {ev.status === "Locked" || ev.status === "Reopen Requested" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          reopenEvaluation(ev.id, "Approved by Admin inside Evaluation console");
                          showToast({ title: `${ev.id} reopened to Draft` });
                        }}
                      >
                        <Unlock className="h-3.5 w-3.5" />Reopen
                      </Button>
                    ) : null}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const res = setFeedbackPublished(ev.id, !ev.feedbackPublished, ev.participantSummary || "Reviewed qualitative summary (Demo).");
                        showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                      }}
                    >
                      {ev.feedbackPublished ? "Unpublish FB" : "Publish FB"}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>
    </AdminShell>
  );
}
