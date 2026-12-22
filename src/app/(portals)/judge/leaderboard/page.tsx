"use client";

import { useMemo, useState } from "react";
import { ShieldAlert, Trophy } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
} from "@/components/judge/judge-primitives";

export default function JudgeLeaderboardPage() {
  const { evaluations, teams, tracks } = useCommandStore();
  const [roundTab, setRoundTab] = useState<"combined" | "online" | "finale">("combined");
  const [domainFilter, setDomainFilter] = useState("All");

  const rows = useMemo(() => {
    const map = new Map<
      string,
      {
        teamId: string;
        teamName: string;
        domain: string;
        college: string;
        sum: number;
        count: number;
        lockedCount: number;
        coiExcluded: number;
      }
    >();

    for (const ev of evaluations) {
      const round = ev.round ?? "online";
      if (roundTab !== "combined" && round !== roundTab) continue;
      const team = teams.find((t) => t.id === ev.teamId);
      const domain = tracks.find((t) => t.id === team?.trackId)?.name ?? "Open Innovation";
      if (domainFilter !== "All" && domain !== domainFilter) continue;

      const curr = map.get(ev.teamId) ?? {
        teamId: ev.teamId,
        teamName: team?.name ?? ev.teamId,
        domain,
        college: team?.college ?? "Demo College",
        sum: 0,
        count: 0,
        lockedCount: 0,
        coiExcluded: 0,
      };
      if (ev.conflictOfInterest) {
        curr.coiExcluded += 1;
      } else {
        curr.sum += ev.total;
        curr.count += 1;
        if (ev.status === "Locked") curr.lockedCount += 1;
      }
      map.set(ev.teamId, curr);
    }

    return Array.from(map.values())
      .filter((r) => r.count > 0 || r.coiExcluded > 0)
      .map((r) => ({
        ...r,
        avg: r.count > 0 ? Math.round((r.sum / r.count) * 10) / 10 : null,
      }))
      .sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1));
  }, [evaluations, teams, tracks, roundTab, domainFilter]);

  return (
    <JudgeShell
      pageTitle="Internal Ranking"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Internal Ranking" }]}
    >
      <JudgeIntro
        eyebrow="Confidential Demo View"
        title="Internal Tactical Ranking Board"
        description="Automatically aggregates non-COI scores across judges. Strictly internal demo simulation — never exposed on public /results or participant screens."
      />
      <JudgeBanner message="Zero official winners are declared here. Rankings automatically exclude COI-flagged evaluations." />

      <JudgeCard className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["combined", "online", "finale"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setRoundTab(t)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                roundTab === t
                  ? "border-[#DC2626]/65 bg-[#DC2626]/18 text-[#FCA5A5]"
                  : "border-slate-400/20 bg-[#0C101A] text-[#CBD5E1]"
              }`}
            >
              {t === "finale" ? "Grand Finale" : t === "online" ? "Round 1 Online" : "Combined"}
            </button>
          ))}
        </div>
        <select
          aria-label="Filter ranking by domain"
          value={domainFilter}
          onChange={(e) => setDomainFilter(e.target.value)}
          className="h-9 rounded-lg border border-slate-400/22 bg-[#07090F] px-3 text-xs text-[#F4F4F5]"
        >
          <option value="All">All Domains</option>
          {tracks.map((tr) => (
            <option key={tr.id} value={tr.name}>{tr.name}</option>
          ))}
        </select>
      </JudgeCard>

      <JudgeCard className="overflow-x-auto p-5">
        {rows.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#94A3B8]">
            No scored evaluations match this filter.
          </p>
        ) : (
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead className="border-b border-slate-400/15 font-mono text-[10px] text-[#94A3B8] uppercase">
              <tr>
                <th className="py-2">Rank</th>
                <th className="py-2">Team</th>
                <th className="py-2">Domain</th>
                <th className="py-2">Valid Evals</th>
                <th className="py-2">Locked</th>
                <th className="py-2">COI Excluded</th>
                <th className="py-2">Weighted Avg</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rows.map((r, i) => (
                <tr key={r.teamId}>
                  <td className="py-3 font-mono font-bold text-[#F4F4F5]">
                    <span className="inline-flex items-center gap-1">
                      {i === 0 ? <Trophy className="h-3.5 w-3.5 text-[#EF4444]" /> : null}
                      #{i + 1}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className="font-medium text-[#F4F4F5]">{r.teamName}</span>
                    <span className="block font-mono text-[10px] text-[#94A3B8]">{r.college}</span>
                  </td>
                  <td className="py-3"><JudgeBadge label={r.domain} /></td>
                  <td className="py-3 font-mono">{r.count}</td>
                  <td className="py-3 font-mono">{r.lockedCount}</td>
                  <td className="py-3 font-mono">
                    {r.coiExcluded > 0 ? (
                      <span className="inline-flex items-center gap-1 text-[#FCA5A5]">
                        <ShieldAlert className="h-3 w-3" />{r.coiExcluded}
                      </span>
                    ) : (
                      "0"
                    )}
                  </td>
                  <td className="py-3 font-display text-base font-bold text-[#F4F4F5]">
                    {r.avg !== null ? `${r.avg} / 100` : "COI Only"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </JudgeCard>
    </JudgeShell>
  );
}
