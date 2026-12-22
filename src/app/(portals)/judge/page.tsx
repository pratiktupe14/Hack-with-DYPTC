"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Award,
  Globe,
  Lock,
  MessageSquare,
  ShieldAlert,
  Sliders,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
  JudgeKpi,
} from "@/components/judge/judge-primitives";
import { Button } from "@/components/ui/button";

export default function JudgeOverviewPage() {
  const {
    judges,
    submissions,
    finalSubmissions,
    evaluations,
    coiDeclarations,
    activityLogs,
    judgePreferences,
  } = useCommandStore();

  const activeJudge =
    judges.find((j) => j.id === judgePreferences.activeJudgeId) ?? judges[0];
  const judgeId = activeJudge?.id ?? "DEMO-JDG-01";

  const stats = useMemo(() => {
    const mine = evaluations.filter((e) => e.judgeId === judgeId);
    const assignedR1 = submissions.filter((s) => s.assignedJudgeIds.includes(judgeId));
    const assignedR2 = finalSubmissions.filter((s) => s.assignedJudgeIds.includes(judgeId));
    const locked = mine.filter((e) => e.status === "Locked").length;
    const drafts = mine.filter((e) => e.status === "Draft").length;
    const submitted = mine.filter((e) => e.status === "Submitted").length;
    const reopen = evaluations.filter((e) => e.status === "Reopen Requested").length;
    const activeCoi = coiDeclarations.filter((c) => c.status === "Active").length;
    const publishedFb = evaluations.filter((e) => e.feedbackPublished).length;
    return {
      assignedTotal: assignedR1.length + assignedR2.length,
      mineCount: mine.length,
      locked,
      drafts,
      submitted,
      reopen,
      activeCoi,
      publishedFb,
    };
  }, [evaluations, submissions, finalSubmissions, judgeId, coiDeclarations]);

  const statusChart = useMemo(
    () => [
      { stage: "Assigned", count: stats.assignedTotal },
      { stage: "Draft", count: stats.drafts },
      { stage: "Submitted", count: stats.submitted },
      { stage: "Locked", count: stats.locked },
      { stage: "COI Active", count: stats.activeCoi },
    ],
    [stats]
  );

  const recentJudgeLogs = useMemo(
    () =>
      activityLogs
        .filter((l) =>
          ["Judge Portal", "Evaluation", "COI Manager", "Feedback Controls"].includes(
            l.module
          )
        )
        .slice(0, 6),
    [activityLogs]
  );

  return (
    <JudgeShell
      pageTitle="Jury Command Overview"
      breadcrumbs={[{ label: "Judge Portal" }, { label: "Overview" }]}
    >
      <JudgeIntro
        eyebrow={`War Machine Tactical Console · ${judgeId}`}
        title="Evaluation Readiness Deck"
        description={`National-Level Agentic AI Hackathon — ${EVENT_CONFIG.grandFinaleDateLabel} (${EVENT_CONFIG.durationHours} Hours). Monitor assigned submissions, active COI flags, locking queue, and live Admin sync.`}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm" className="bg-[#DC2626] text-white hover:bg-[#B91C1C]">
              <Link href="/judge/online-evaluation">
                <Globe className="h-3.5 w-3.5" />
                Online Eval
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href="/judge/finale-evaluation">
                <Award className="h-3.5 w-3.5" />
                Finale Eval
              </Link>
            </Button>
          </div>
        }
      />

      <JudgeBanner />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <JudgeKpi
          label="Assigned Builds"
          value={stats.assignedTotal}
          hint={`${submissions.length} R1 · ${finalSubmissions.length} R2 in panel`}
        />
        <JudgeKpi
          label="Locked Scores"
          value={stats.locked}
          hint={`${stats.submitted} submitted · ${stats.drafts} draft`}
          tone="white"
        />
        <JudgeKpi
          label="Active COI Flags"
          value={stats.activeCoi}
          hint={stats.activeCoi > 0 ? "Scoring blocked on flagged teams" : "Panel clear"}
          tone={stats.activeCoi > 0 ? "crimson" : "silver"}
        />
        <JudgeKpi
          label="Published Feedback"
          value={stats.publishedFb}
          hint={`${stats.reopen} reopen request(s)`}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <JudgeCard className="space-y-4 p-5 xl:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">
                Personal Evaluation Throughput (Demo)
              </h3>
              <p className="font-mono text-[10px] text-[#94A3B8]">
                Derived dynamically from shared Command Hub store
              </p>
            </div>
            <JudgeBadge label="Synced with Admin" />
          </div>
          <div className="h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="stage" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0C101A",
                    border: "1px solid rgba(203,213,225,0.22)",
                    borderRadius: "8px",
                    color: "#F4F4F5",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" fill="#DC2626" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </JudgeCard>

        <JudgeCard className="flex flex-col justify-between gap-4 p-5 xl:col-span-5">
          <div className="space-y-3">
            <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">
              Tactical Quick Actions
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {[
                { label: "Review Assigned Teams", href: "/judge/assigned", icon: ArrowRight },
                { label: "Configure Scoring Rubrics", href: "/judge/rubrics", icon: Sliders },
                { label: "Declare / Audit COI", href: "/judge/conflicts", icon: ShieldAlert },
                { label: "Control Participant Feedback", href: "/judge/feedback", icon: MessageSquare },
                { label: "Manage Locks & Reopening", href: "/judge/locks", icon: Lock },
              ].map((q) => {
                const Icon = q.icon;
                return (
                  <Link
                    key={q.href}
                    href={q.href}
                    className="flex items-center justify-between rounded-lg border border-slate-400/15 bg-[#0C101A]/80 px-3.5 py-2.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#DC2626]/45 hover:bg-slate-300/10"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-3.5 w-3.5 text-[#EF4444]" />
                      {q.label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8]" />
                  </Link>
                );
              })}
            </div>
          </div>

          <p className="font-mono text-[10px] text-[#94A3B8]">
            Planned Jury Size: {EVENT_CONFIG.expectedMetrics.plannedJudges} judges · Demo fixtures only — zero real scoring records.
          </p>
        </JudgeCard>
      </div>

      {/* Sync audit preview */}
      <JudgeCard className="p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">
            Recent Admin–Judge Sync Events
          </h3>
          <Link
            href="/judge/history"
            className="font-mono text-[10px] text-[#FCA5A5] hover:underline"
          >
            Full Audit Trail →
          </Link>
        </div>
        {recentJudgeLogs.length === 0 ? (
          <p className="text-xs text-[#94A3B8]">
            No evaluation events recorded yet. Submit a score or declare a COI to see live sync logs.
          </p>
        ) : (
          <div className="divide-y divide-white/5">
            {recentJudgeLogs.map((l) => (
              <div key={l.id} className="flex flex-col gap-1 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-mono text-[#EF4444]">{l.module}</span>
                  <span className="mx-2 text-[#94A3B8]">·</span>
                  <span className="font-medium text-[#F4F4F5]">{l.action}</span>
                  <span className="ml-2 font-mono text-[10px] text-[#94A3B8]">{l.recordId}</span>
                </div>
                <span className="font-mono text-[10px] text-[#94A3B8]">{l.timestamp}</span>
              </div>
            ))}
          </div>
        )}
      </JudgeCard>
    </JudgeShell>
  );
}
