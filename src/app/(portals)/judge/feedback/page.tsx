"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, MessageSquare } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
  JudgeKpi,
} from "@/components/judge/judge-primitives";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { AdminEvaluation } from "@/types/admin";

function FeedbackRowCard({
  ev,
  teamName,
  allowPublish,
}: {
  ev: AdminEvaluation;
  teamName: string;
  allowPublish: boolean;
}) {
  const setFeedbackPublished = useCommandStore((s) => s.setFeedbackPublished);
  const showToast = useUIStore((s) => s.showToast);
  const [summary, setSummary] = useState(ev.participantSummary ?? "");

  return (
    <JudgeCard accent={ev.feedbackPublished ? "silver" : "default"} className="space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[#EF4444]">{ev.id}</span>
          <JudgeBadge label={ev.round === "finale" ? "Grand Finale" : "Online R1"} />
          <JudgeBadge label={ev.feedbackPublished ? "Published (Demo)" : "Private"} />
          <JudgeBadge label={ev.status ?? "Submitted"} />
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#94A3B8]">
          <Lock className="h-3 w-3" />Numeric score ({ev.total}) stays private
        </span>
      </div>

      <div>
        <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">
          {teamName} <span className="font-mono text-xs text-[#94A3B8]">({ev.teamId})</span>
        </h3>
        <p className="mt-1 text-[11px] text-[#94A3B8]">
          Judge: {ev.judgeId} · Published At: {ev.feedbackPublishedAt ?? "Not published"}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-400/12 bg-[#0C101A]/80 p-3 text-xs">
          <p className="mb-1 font-mono text-[10px] tracking-[0.14em] text-[#FCA5A5] uppercase">
            Internal Panel Note (Never Shared)
          </p>
          <p className="text-[#CBD5E1]">{ev.internalNotes || ev.feedback || "No internal notes recorded."}</p>
        </div>

        <label className="space-y-1.5">
          <span className="font-mono text-[10px] tracking-[0.14em] text-slate-200 uppercase">
            Participant-Facing Summary (Sanitized)
          </span>
          <Textarea
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Write constructive feedback without disclosing unofficial numeric scores..."
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          disabled={!allowPublish}
          onClick={() => {
            const res = setFeedbackPublished(ev.id, true, summary);
            showToast({ title: res.message, variant: res.ok ? "default" : "error" });
          }}
          className="bg-[#DC2626] text-white hover:bg-[#B91C1C] disabled:opacity-45"
        >
          <Eye className="h-3.5 w-3.5" />
          {!allowPublish
            ? "Admin Release Required"
            : ev.feedbackPublished
              ? "Update Published Summary"
              : "Publish to Participant Demo"}
        </Button>
        {ev.feedbackPublished ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const res = setFeedbackPublished(ev.id, false, summary);
              showToast({ title: res.message });
            }}
          >
            <EyeOff className="h-3.5 w-3.5" />
            Unpublish
          </Button>
        ) : null}
      </div>
    </JudgeCard>
  );
}

export default function JudgeFeedbackPage() {
  const { evaluations, teams, juryGovernance } = useCommandStore();
  const published = evaluations.filter((e) => e.feedbackPublished).length;
  const draftOnly = evaluations.length - published;

  return (
    <JudgeShell
      pageTitle="Feedback Controls"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Feedback Controls" }]}
    >
      <JudgeIntro
        eyebrow="Controlled Release"
        title="Participant Feedback Publication"
        description="Explicitly review and publish qualitative feedback summaries. Internal panel notes and unofficial numeric scores are strictly blocked from participant views."
      />
      <JudgeBanner
        message={
          juryGovernance.allowJudgeFeedbackPublish
            ? "Admin unlocked direct feedback publication. Publishing for DEMO-TEAM-407 mirrors a clearly labeled DEMO summary to Participant announcements."
            : "Admin-only feedback release is active: Judges prepare qualitative summaries here while final publication occurs in /admin/evaluation."
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <JudgeKpi label="Total Evaluations" value={evaluations.length} />
        <JudgeKpi label="Published Summaries" value={published} tone="white" />
        <JudgeKpi label="Private / Held" value={draftOnly} tone="crimson" />
      </div>

      <div className="space-y-4">
        {evaluations.length === 0 ? (
          <JudgeCard className="flex flex-col items-center gap-2 p-8 text-center text-sm text-[#94A3B8]">
            <MessageSquare className="h-6 w-6" />
            No evaluations available yet.
          </JudgeCard>
        ) : (
          evaluations.map((ev) => (
            <FeedbackRowCard
              key={ev.id}
              ev={ev}
              teamName={teams.find((t) => t.id === ev.teamId)?.name ?? ev.teamId}
              allowPublish={juryGovernance.allowJudgeFeedbackPublish}
            />
          ))
        )}
      </div>
    </JudgeShell>
  );
}
