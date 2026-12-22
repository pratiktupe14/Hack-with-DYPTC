"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileText } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
} from "@/components/judge/judge-primitives";
import { Button } from "@/components/ui/button";

export default function JudgeSubmissionsPage() {
  const { submissions, finalSubmissions, missions } = useCommandStore();
  const [tab, setTab] = useState<"online" | "finale">("online");

  return (
    <JudgeShell
      pageTitle="Submission Inspection"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Submissions" }]}
    >
      <JudgeIntro
        eyebrow="Evidence Review Deck"
        title="Submissions Archive"
        description="Inspect abstracts, repositories, attached decks, and assigned evaluator slots before entering scores."
      />
      <JudgeBanner />

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={tab === "online" ? "default" : "outline"}
          className={tab === "online" ? "bg-[#DC2626] text-white" : ""}
          onClick={() => setTab("online")}
        >
          Round 1 Online ({submissions.length})
        </Button>
        <Button
          size="sm"
          variant={tab === "finale" ? "default" : "outline"}
          className={tab === "finale" ? "bg-[#DC2626] text-white" : ""}
          onClick={() => setTab("finale")}
        >
          Round 2 Grand Finale ({finalSubmissions.length})
        </Button>
      </div>

      {tab === "online" ? (
        <div className="space-y-4">
          {submissions.map((sub) => {
            const mission = missions.find((m) => m.id === sub.missionId);
            return (
              <JudgeCard key={sub.id} className="space-y-3 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-[#EF4444]">{sub.id}</span>
                      <JudgeBadge label={sub.status} />
                      {sub.locked ? <JudgeBadge label="Submission Locked" /> : null}
                    </div>
                    <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">{sub.title}</h3>
                    <p className="text-xs text-[#CBD5E1]">{sub.teamName} ({sub.teamId})</p>
                  </div>
                  <Button asChild size="sm" variant="outline" className="shrink-0">
                    <Link href="/judge/online-evaluation">
                      Evaluate <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
                <p className="text-xs leading-relaxed text-[#CBD5E1]/90">{sub.abstract}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[10px] text-[#94A3B8]">
                  <span>Mission: {mission?.code ?? "TBA"}</span>
                  <span className="inline-flex items-center gap-1">
                    <FileText className="h-3 w-3" />Deck: {sub.deckName ?? "None attached"}
                  </span>
                  <span>Judges: {sub.assignedJudgeIds.length ? sub.assignedJudgeIds.join(", ") : "Unassigned"}</span>
                  {sub.githubUrl ? (
                    <a href={sub.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-200 hover:underline">
                      GitHub <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </JudgeCard>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {finalSubmissions.map((fs) => (
            <JudgeCard key={fs.id} accent="silver" className="space-y-3 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#EF4444]">{fs.id} · v{fs.version}</span>
                    <JudgeBadge label={fs.evalStatus} />
                    {fs.locked ? <JudgeBadge label="Locked Build" /> : null}
                  </div>
                  <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">{fs.title}</h3>
                  <p className="text-xs text-[#CBD5E1]">{fs.teamName} ({fs.teamId})</p>
                </div>
                <Button asChild size="sm" variant="outline" className="shrink-0">
                  <Link href="/judge/finale-evaluation">
                    Score Finale <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[10px] text-[#94A3B8]">
                <span>Deck: {fs.deckName ?? "TBA"}</span>
                <span>Arch: {fs.architectureDoc ?? "TBA"}</span>
                <span>Docs: {fs.documentation ?? "TBA"}</span>
                <span>Synced Avg: {fs.finalScore ?? "Pending"}</span>
              </div>
            </JudgeCard>
          ))}
        </div>
      )}
    </JudgeShell>
  );
}
