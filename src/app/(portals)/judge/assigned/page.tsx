"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Award, Globe, Search, ShieldAlert } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
} from "@/components/judge/judge-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function JudgeAssignedPage() {
  const {
    submissions,
    finalSubmissions,
    teams,
    tracks,
    evaluations,
    coiDeclarations,
    judgePreferences,
    declareCoi,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [scope, setScope] = useState<"mine" | "all">("all");
  const [roundFilter, setRoundFilter] = useState<"all" | "online" | "finale">("all");
  const [query, setQuery] = useState("");
  const judgeId = judgePreferences.activeJudgeId;

  const rows = useMemo(() => {
    const r1 = submissions.map((s) => {
      const team = teams.find((t) => t.id === s.teamId);
      const track = tracks.find((t) => t.id === team?.trackId);
      const ev = evaluations.find(
        (e) => e.submissionId === s.id && e.judgeId === judgeId && (e.round ?? "online") === "online"
      );
      const coi = coiDeclarations.some(
        (c) => c.judgeId === judgeId && c.teamId === s.teamId && c.status === "Active"
      );
      return {
        id: s.id,
        round: "online" as const,
        teamId: s.teamId,
        teamName: s.teamName,
        title: s.title,
        domain: track?.name ?? "Open Innovation",
        college: team?.college ?? "Demo College",
        assignedToMe: s.assignedJudgeIds.includes(judgeId),
        evalStatus: ev?.status ?? "Not Started",
        total: ev?.total ?? null,
        coi,
        href: "/judge/online-evaluation",
      };
    });

    const r2 = finalSubmissions.map((f) => {
      const team = teams.find((t) => t.id === f.teamId);
      const track = tracks.find((t) => t.id === team?.trackId);
      const ev = evaluations.find(
        (e) => e.submissionId === f.id && e.judgeId === judgeId && e.round === "finale"
      );
      const coi = coiDeclarations.some(
        (c) => c.judgeId === judgeId && c.teamId === f.teamId && c.status === "Active"
      );
      return {
        id: f.id,
        round: "finale" as const,
        teamId: f.teamId,
        teamName: f.teamName,
        title: f.title,
        domain: track?.name ?? "Open Innovation",
        college: team?.college ?? "Demo College",
        assignedToMe: f.assignedJudgeIds.includes(judgeId),
        evalStatus: ev?.status ?? "Not Started",
        total: ev?.total ?? null,
        coi,
        href: "/judge/finale-evaluation",
      };
    });

    const q = query.trim().toLowerCase();
    return [...r1, ...r2].filter((row) => {
      if (scope === "mine" && !row.assignedToMe) return false;
      if (roundFilter !== "all" && row.round !== roundFilter) return false;
      if (q && !`${row.id} ${row.teamName} ${row.title} ${row.domain} ${row.college}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [submissions, finalSubmissions, teams, tracks, evaluations, coiDeclarations, judgeId, scope, roundFilter, query]);

  return (
    <JudgeShell
      pageTitle="Assigned Teams"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Assigned Teams" }]}
    >
      <JudgeIntro
        eyebrow="Evaluation Queue"
        title="Assigned Teams &amp; Builds"
        description="Inspect Round 1 online proposals and Round 2 Grand Finale builds routed to your jury slot. Toggle panel view or flag conflicts directly."
      />
      <JudgeBanner />

      <JudgeCard className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search team, submission ID, domain, or college..."
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "mine"] as const).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setScope(val)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                scope === val
                  ? "border-[#DC2626]/65 bg-[#DC2626]/18 text-[#FCA5A5]"
                  : "border-slate-400/20 bg-[#0C101A] text-[#CBD5E1]"
              }`}
            >
              {val === "mine" ? "My Assignments" : "All Panel"}
            </button>
          ))}
          {(["all", "online", "finale"] as const).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setRoundFilter(val)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                roundFilter === val
                  ? "border-slate-200/50 bg-slate-200/15 text-white"
                  : "border-slate-400/20 bg-[#0C101A] text-[#94A3B8]"
              }`}
            >
              {val}
            </button>
          ))}
        </div>
      </JudgeCard>

      {rows.length === 0 ? (
        <JudgeCard className="p-8 text-center text-sm text-[#94A3B8]">
          No assigned builds match the active filter.
        </JudgeCard>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {rows.map((row) => (
            <JudgeCard key={`${row.round}-${row.id}`} accent={row.coi ? "crimson" : "silver"} className="flex flex-col justify-between gap-4 p-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] text-[#EF4444]">{row.id}</span>
                  <JudgeBadge label={row.round === "finale" ? "Grand Finale" : "Online R1"} />
                  <JudgeBadge label={row.coi ? "COI Blocked" : row.evalStatus} />
                  {row.assignedToMe ? <JudgeBadge label="Assigned" /> : null}
                </div>
                <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">{row.title}</h3>
                <p className="text-xs text-[#CBD5E1]">
                  {row.teamName} ({row.teamId}) · {row.domain}
                </p>
                <p className="text-[11px] text-[#94A3B8]">
                  {row.college} · Score:{" "}
                  <strong className="font-mono text-[#F4F4F5]">
                    {row.coi ? "Blocked" : row.total !== null ? `${row.total} / 100` : "Pending"}
                  </strong>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm" className="bg-[#DC2626] text-white hover:bg-[#B91C1C]">
                  <Link href={row.href}>
                    {row.round === "finale" ? <Award className="h-3.5 w-3.5" /> : <Globe className="h-3.5 w-3.5" />}
                    Open Evaluator
                  </Link>
                </Button>
                {!row.coi ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const res = declareCoi({
                        judgeId,
                        teamId: row.teamId,
                        reason: "Quick COI flag raised from Assigned Teams queue (Demo).",
                      });
                      showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                    }}
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Flag COI
                  </Button>
                ) : (
                  <Button asChild size="sm" variant="outline" className="border-[#DC2626]/50 text-[#FCA5A5]">
                    <Link href="/judge/conflicts">Resolve COI</Link>
                  </Button>
                )}
              </div>
            </JudgeCard>
          ))}
        </div>
      )}
    </JudgeShell>
  );
}
