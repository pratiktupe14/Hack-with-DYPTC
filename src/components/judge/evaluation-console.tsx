"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Lock,
  MapPin,
  Save,
  ShieldAlert,
  Unlock,
} from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import {
  JudgeBadge,
  JudgeCard,
  JudgeReasonModal,
} from "./judge-primitives";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { AdminEvaluation, RubricCriterion } from "@/types/admin";

interface NormalizedTarget {
  id: string;
  teamId: string;
  teamName: string;
  title: string;
  subtitle: string;
  metaLine: string;
  githubUrl: string;
  liveUrl?: string;
  deckName: string | null;
  venueLine?: string;
}

function EvaluationEditorForm({
  target,
  round,
  judgeId,
  criteria,
  existingEval,
  hasActiveCoi,
  autosaveEnabled,
}: {
  target: NormalizedTarget;
  round: "online" | "finale";
  judgeId: string;
  criteria: RubricCriterion[];
  existingEval: AdminEvaluation | undefined;
  hasActiveCoi: boolean;
  autosaveEnabled: boolean;
}) {
  const saveJudgeEvaluationDraft = useCommandStore((s) => s.saveJudgeEvaluationDraft);
  const submitJudgeEvaluation = useCommandStore((s) => s.submitJudgeEvaluation);
  const lockEvaluation = useCommandStore((s) => s.lockEvaluation);
  const requestEvaluationReopen = useCommandStore((s) => s.requestEvaluationReopen);
  const setFeedbackPublished = useCommandStore((s) => s.setFeedbackPublished);
  const showToast = useUIStore((s) => s.showToast);

  const [scores, setScores] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      criteria.map((c) => [c.id, existingEval?.scores[c.id] ?? 0])
    )
  );
  const [internalNotes, setInternalNotes] = useState(existingEval?.internalNotes ?? existingEval?.feedback ?? "");
  const [participantSummary, setParticipantSummary] = useState(existingEval?.participantSummary ?? "");
  const [demoNotes, setDemoNotes] = useState(existingEval?.demoNotes ?? "");
  const [autosaveStatus, setAutosaveStatus] = useState<string>(
    existingEval?.lastAutosavedAt ? `Autosaved ${existingEval.lastAutosavedAt}` : "Ready"
  );
  const [reopenOpen, setReopenOpen] = useState(false);

  const isLocked = existingEval?.status === "Locked";
  const isReopenRequested = existingEval?.status === "Reopen Requested";
  const disabled = isLocked || hasActiveCoi;

  const totalScore = useMemo(
    () => criteria.reduce((sum, c) => sum + Number(scores[c.id] ?? 0), 0),
    [criteria, scores]
  );
  const maxPossible = useMemo(
    () => criteria.reduce((sum, c) => sum + c.maxMarks, 0),
    [criteria]
  );

  // Debounced autosave — skips initial mount and locked/COI records
  const firstRunRef = useRef(true);
  useEffect(() => {
    if (firstRunRef.current) {
      firstRunRef.current = false;
      return;
    }
    if (!autosaveEnabled || disabled) return;

    const timer = window.setTimeout(() => {
      saveJudgeEvaluationDraft({
        submissionId: target.id,
        teamId: target.teamId,
        judgeId,
        round,
        scores,
        internalNotes,
        participantSummary,
        demoNotes: round === "finale" ? demoNotes : undefined,
      });
      const hhmm = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setAutosaveStatus(`Autosaved locally at ${hhmm}`);
    }, 650);

    return () => window.clearTimeout(timer);
  }, [
    scores,
    internalNotes,
    participantSummary,
    demoNotes,
    autosaveEnabled,
    disabled,
    saveJudgeEvaluationDraft,
    target.id,
    target.teamId,
    judgeId,
    round,
  ]);

  const handleSaveDraft = () => {
    if (disabled) return;
    saveJudgeEvaluationDraft({
      submissionId: target.id,
      teamId: target.teamId,
      judgeId,
      round,
      scores,
      internalNotes,
      participantSummary,
      demoNotes: round === "finale" ? demoNotes : undefined,
    });
    setAutosaveStatus("Draft saved manually");
    showToast({ title: "Evaluation draft saved locally" });
  };

  const handleSubmit = (lockNow: boolean) => {
    const res = submitJudgeEvaluation({
      submissionId: target.id,
      teamId: target.teamId,
      judgeId,
      round,
      scores,
      internalNotes,
      participantSummary,
      demoNotes: round === "finale" ? demoNotes : undefined,
      lockNow,
    });
    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
  };

  return (
    <div className="space-y-5">
      {/* Submission brief */}
      <JudgeCard accent={hasActiveCoi ? "crimson" : isLocked ? "locked" : "silver"} className="p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-[#EF4444]">{target.id}</span>
              <span className="font-mono text-xs text-[#94A3B8]">· {target.teamId}</span>
              {hasActiveCoi ? <JudgeBadge label="Active COI — Blocked" /> : null}
              <JudgeBadge label={existingEval?.status ?? "Not Started"} />
              <JudgeBadge
                label={existingEval?.feedbackPublished ? "Feedback Published" : "Feedback Private"}
              />
            </div>
            <h3 className="font-heading text-lg font-semibold text-[#F4F4F5]">{target.title}</h3>
            <p className="text-xs text-[#CBD5E1]">{target.subtitle}</p>
            <p className="font-mono text-[10px] text-[#94A3B8]">{target.metaLine}</p>
            {target.venueLine ? (
              <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-[#EF4444]" />
                {target.venueLine}
              </p>
            ) : null}
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {target.githubUrl ? (
              <Button asChild size="sm" variant="outline">
                <a href={target.githubUrl} target="_blank" rel="noreferrer">
                  Repo <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            ) : null}
            {target.liveUrl ? (
              <Button asChild size="sm" variant="outline">
                <a href={target.liveUrl} target="_blank" rel="noreferrer">
                  Live Demo <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </JudgeCard>

      {hasActiveCoi ? (
        <JudgeCard accent="crimson" className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 text-xs text-[#FCA5A5]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              An active Conflict of Interest (COI) is declared between <strong>{judgeId}</strong> and{" "}
              <strong>{target.teamName}</strong>. Scoring controls are locked for neutrality.
            </p>
          </div>
          <Button asChild size="sm" variant="outline" className="shrink-0 border-[#DC2626]/50 text-[#FCA5A5]">
            <Link href="/judge/conflicts">Manage COI</Link>
          </Button>
        </JudgeCard>
      ) : null}

      {isLocked ? (
        <JudgeCard accent="locked" className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5 text-xs text-slate-200">
            <p className="flex items-center gap-1.5 font-semibold">
              <Lock className="h-4 w-4 text-slate-300" />
              Evaluation Locked ({existingEval?.lockedAt ?? "Verified"})
            </p>
            <p className="text-[#94A3B8]">
              Scores are immutable until Admin approves a reopen request (or reopen via Admin → Evaluation).
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setReopenOpen(true)}
            className="shrink-0 border-slate-300/35"
          >
            <Unlock className="h-3.5 w-3.5" />
            Request Reopen
          </Button>
        </JudgeCard>
      ) : null}

      {isReopenRequested ? (
        <div className="rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-4 py-3 text-xs text-[#FCD34D]">
          Reopen request pending Admin review — Reason: &ldquo;{existingEval?.reopenReason}&rdquo;.
          Admin can unlock this from <strong>/admin/evaluation</strong> or <strong>/judge/locks</strong>.
        </div>
      ) : null}

      {/* Rubric grid + live calculator */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <JudgeCard className="space-y-4 p-5 xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-heading text-sm font-semibold text-[#F4F4F5]">
                {round === "finale" ? "Grand Finale" : "Round 1 Online"} Scoring Rubric
              </h4>
              <p className="font-mono text-[10px] text-[#94A3B8]">{autosaveStatus}</p>
            </div>
            <Link
              href="/judge/rubrics"
              className="font-mono text-[10px] text-[#FCA5A5] underline-offset-4 hover:underline"
            >
              Configure Weights →
            </Link>
          </div>

          <div className="space-y-4">
            {criteria.map((c) => {
              const val = scores[c.id] ?? 0;
              const pct = Math.round((val / Math.max(1, c.maxMarks)) * 100);
              return (
                <div key={c.id} className="space-y-1.5 rounded-lg border border-slate-400/12 bg-[#0C101A]/75 p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor={`score-${c.id}`}
                      className="font-heading text-xs font-medium text-[#F4F4F5] sm:text-sm"
                    >
                      {c.label}
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id={`score-${c.id}`}
                        type="number"
                        min={0}
                        max={c.maxMarks}
                        disabled={disabled}
                        value={val}
                        onChange={(e) => {
                          const clamped = Math.min(
                            c.maxMarks,
                            Math.max(0, Number(e.target.value) || 0)
                          );
                          setScores((prev) => ({ ...prev, [c.id]: clamped }));
                        }}
                        className="h-8 w-16 rounded border border-slate-400/25 bg-[#07090F] px-2 text-right font-mono text-xs text-[#F4F4F5] disabled:opacity-50"
                      />
                      <span className="font-mono text-xs text-[#94A3B8]">/ {c.maxMarks}</span>
                    </div>
                  </div>
                  <input
                    aria-label={`${c.label} slider`}
                    type="range"
                    min={0}
                    max={c.maxMarks}
                    step={1}
                    disabled={disabled}
                    value={val}
                    onChange={(e) =>
                      setScores((prev) => ({ ...prev, [c.id]: Number(e.target.value) }))
                    }
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-700 accent-[#DC2626] disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <div className="flex justify-between font-mono text-[10px] text-[#94A3B8]">
                    <span>0</span>
                    <span>{pct}% of criterion weight</span>
                    <span>{c.maxMarks}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </JudgeCard>

        {/* Live score summary & feedback publication */}
        <div className="space-y-5 xl:col-span-4">
          <JudgeCard accent="crimson" className="space-y-4 p-5">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#FCA5A5] uppercase">
              Automatic Calculation
            </p>
            <div className="flex items-baseline gap-2">
              <span
                data-testid="live-total-score"
                className="font-display text-4xl font-bold text-[#F4F4F5]"
              >
                {totalScore}
              </span>
              <span className="font-mono text-sm text-[#94A3B8]">/ {maxPossible}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full bg-gradient-to-r from-[#DC2626] to-[#CBD5E1] transition-[width] duration-200"
                style={{ width: `${Math.min(100, Math.round((totalScore / Math.max(1, maxPossible)) * 100))}%` }}
              />
            </div>
            <div className="space-y-2 pt-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={disabled}
                onClick={handleSaveDraft}
                className="w-full"
              >
                <Save className="h-3.5 w-3.5" />
                Save Draft Locally
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={disabled}
                onClick={() => handleSubmit(false)}
                className="w-full bg-slate-200 text-[#090B12] hover:bg-white"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Submit Evaluation
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={disabled}
                onClick={() => handleSubmit(true)}
                className="w-full bg-[#DC2626] text-white hover:bg-[#B91C1C]"
              >
                <Lock className="h-3.5 w-3.5" />
                Submit &amp; Lock Score
              </Button>
              {existingEval && existingEval.status === "Submitted" ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    lockEvaluation(existingEval.id);
                    showToast({ title: `Evaluation ${existingEval.id} locked` });
                  }}
                  className="w-full border-slate-300/35"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Lock Existing Submission
                </Button>
              ) : null}
            </div>
          </JudgeCard>

          <JudgeCard className="space-y-3 p-5">
            <h4 className="font-heading text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
              Feedback Publication Control
            </h4>
            <p className="text-[11px] leading-relaxed text-[#94A3B8]">
              Internal panel notes stay strictly private. Only the qualitative summary below can be published to the Participant Dashboard (numeric scores are never exposed).
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={!existingEval}
              onClick={() => {
                if (!existingEval) return;
                const nextPub = !existingEval.feedbackPublished;
                const res = setFeedbackPublished(existingEval.id, nextPub, participantSummary);
                showToast({
                  title: res.message,
                  variant: res.ok ? "default" : "error",
                });
              }}
              className="w-full"
            >
              {existingEval?.feedbackPublished
                ? "Unpublish Feedback Summary"
                : "Publish Demo Feedback Summary"}
            </Button>
            {!existingEval ? (
              <p className="font-mono text-[10px] text-[#94A3B8]">
                Save or submit first to enable publication toggle.
              </p>
            ) : null}
          </JudgeCard>
        </div>
      </div>

      {/* Notes separation */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <JudgeCard className="space-y-2 p-5">
          <label htmlFor="internal-notes" className="font-heading text-xs font-semibold text-[#F4F4F5]">
            Confidential Panel Notes (Internal Only)
          </label>
          <Textarea
            id="internal-notes"
            rows={4}
            disabled={disabled}
            value={internalNotes}
            onChange={(e) => setInternalNotes(e.target.value)}
            placeholder="Never shown to participants. Visible only to Admin & Jury sync..."
          />
        </JudgeCard>

        <JudgeCard className="space-y-2 p-5">
          <label htmlFor="participant-summary" className="font-heading text-xs font-semibold text-[#F4F4F5]">
            Participant-Safe Qualitative Feedback
          </label>
          <Textarea
            id="participant-summary"
            rows={4}
            disabled={isLocked && Boolean(existingEval?.feedbackPublished)}
            value={participantSummary}
            onChange={(e) => setParticipantSummary(e.target.value)}
            placeholder="Constructive summary eligible for explicit publication (no numeric scores)..."
          />
        </JudgeCard>
      </div>

      {round === "finale" ? (
        <JudgeCard className="space-y-2 p-5">
          <label htmlFor="finale-demo-notes" className="font-heading text-xs font-semibold text-[#F4F4F5]">
            Grand Finale Live Demo &amp; Q&amp;A Observations
          </label>
          <Textarea
            id="finale-demo-notes"
            rows={3}
            disabled={disabled}
            value={demoNotes}
            onChange={(e) => setDemoNotes(e.target.value)}
            placeholder="Record live demo uptime, fallback behavior, table observations..."
          />
        </JudgeCard>
      ) : null}

      <JudgeReasonModal
        open={reopenOpen}
        onOpenChange={setReopenOpen}
        title="Request Evaluation Reopen"
        description={`Request Admin approval to unlock ${existingEval?.id ?? "this evaluation"} back to Draft.`}
        placeholder="Explain why a score adjustment or addendum is required..."
        confirmLabel="Submit Reopen Request"
        onConfirm={(reason) => {
          if (!existingEval) return;
          requestEvaluationReopen(existingEval.id, reason);
          showToast({ title: "Reopen request sent to Admin Evaluation queue" });
        }}
      />
    </div>
  );
}

export function EvaluationConsole({ round }: { round: "online" | "finale" }) {
  const submissions = useCommandStore((s) => s.submissions);
  const finalSubmissions = useCommandStore((s) => s.finalSubmissions);
  const teams = useCommandStore((s) => s.teams);
  const rubric = useCommandStore((s) => s.rubric);
  const finaleRubric = useCommandStore((s) => s.finaleRubric);
  const evaluations = useCommandStore((s) => s.evaluations);
  const coiDeclarations = useCommandStore((s) => s.coiDeclarations);
  const judgePreferences = useCommandStore((s) => s.judgePreferences);
  const judges = useCommandStore((s) => s.judges);

  const activeJudge =
    judges.find((j) => j.id === judgePreferences.activeJudgeId) ?? judges[0];
  const judgeId = activeJudge?.id ?? "DEMO-JDG-01";
  const criteria = round === "finale" ? finaleRubric : rubric;

  const targets: NormalizedTarget[] = useMemo(() => {
    if (round === "online") {
      return submissions.map((sub) => ({
        id: sub.id,
        teamId: sub.teamId,
        teamName: sub.teamName,
        title: sub.title,
        subtitle: sub.abstract,
        metaLine: `Team: ${sub.teamName} · Deck: ${sub.deckName ?? "None attached"} · Submitted: ${sub.submittedAt}`,
        githubUrl: sub.githubUrl,
        deckName: sub.deckName,
      }));
    }
    return finalSubmissions.map((fs) => {
      const team = teams.find((t) => t.id === fs.teamId);
      return {
        id: fs.id,
        teamId: fs.teamId,
        teamName: fs.teamName,
        title: fs.title,
        subtitle: `Round 2 Final Build v${fs.version} · Deck: ${fs.deckName ?? "TBA"} · Arch: ${fs.architectureDoc ?? "TBA"}`,
        metaLine: `Team: ${fs.teamName} · Docs: ${fs.documentation ?? "TBA"} · Updated: ${fs.updatedAt}`,
        githubUrl: fs.repoUrl,
        liveUrl: fs.liveUrl,
        deckName: fs.deckName,
        venueLine: team
          ? `${team.assignedBuilding} · ${team.assignedRoom} · Table ${team.assignedTable}`
          : "Venue assignment TBA",
      };
    });
  }, [round, submissions, finalSubmissions, teams]);

  const [selectedId, setSelectedId] = useState(targets[0]?.id ?? "");
  const activeTarget = targets.find((t) => t.id === selectedId) ?? targets[0];

  const existingEval = useMemo(
    () =>
      activeTarget
        ? evaluations.find(
            (e) =>
              e.submissionId === activeTarget.id &&
              e.judgeId === judgeId &&
              (e.round ?? "online") === round
          )
        : undefined,
    [evaluations, activeTarget, judgeId, round]
  );

  const hasActiveCoi = useMemo(
    () =>
      activeTarget
        ? coiDeclarations.some(
            (c) =>
              c.judgeId === judgeId &&
              c.teamId === activeTarget.teamId &&
              c.status === "Active"
          )
        : false,
    [coiDeclarations, judgeId, activeTarget]
  );

  if (!activeTarget) {
    return (
      <JudgeCard className="p-8 text-center text-sm text-[#94A3B8]">
        No {round === "finale" ? "Grand Finale" : "Round 1"} submissions are available in the local demo store.
      </JudgeCard>
    );
  }

  return (
    <div className="space-y-5">
      {/* Selector ribbon */}
      <JudgeCard className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1 space-y-1">
          <label
            htmlFor={`select-target-${round}`}
            className="font-mono text-[10px] tracking-[0.16em] text-[#94A3B8] uppercase"
          >
            Select {round === "finale" ? "Finalist Build" : "Round 1 Submission"} ({targets.length})
          </label>
          <select
            id={`select-target-${round}`}
            value={activeTarget.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-400/22 bg-[#07090F] px-3 text-xs text-[#F4F4F5]"
          >
            {targets.map((t) => {
              const ev = evaluations.find(
                (e) => e.submissionId === t.id && e.judgeId === judgeId && (e.round ?? "online") === round
              );
              return (
                <option key={t.id} value={t.id}>
                  {t.id} — {t.teamName} ({ev ? `${ev.status ?? "Submitted"} · ${ev.total}` : "Not Started"})
                </option>
              );
            })}
          </select>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 pt-1 sm:pt-4">
          <JudgeBadge label={`Judge: ${judgeId}`} />
          <JudgeBadge label={`Autosave: ${judgePreferences.autosaveEnabled ? "ON" : "OFF"}`} />
        </div>
      </JudgeCard>

      <EvaluationEditorForm
        key={`${activeTarget.id}-${judgeId}-${round}-${existingEval?.status === "Locked" ? "locked" : "open"}`}
        target={activeTarget}
        round={round}
        judgeId={judgeId}
        criteria={criteria}
        existingEval={existingEval}
        hasActiveCoi={hasActiveCoi}
        autosaveEnabled={judgePreferences.autosaveEnabled}
      />
    </div>
  );
}
