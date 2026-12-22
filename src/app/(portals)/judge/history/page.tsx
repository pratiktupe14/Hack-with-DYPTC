"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
} from "@/components/judge/judge-primitives";
import { Input } from "@/components/ui/input";

export default function JudgeHistoryPage() {
  const { evaluations, activityLogs } = useCommandStore();
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("All");

  const judgeAudit = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activityLogs.filter((l) => {
      if (!["Judge Portal", "Evaluation", "COI Manager", "Feedback Controls"].includes(l.module)) {
        return false;
      }
      if (moduleFilter !== "All" && l.module !== moduleFilter) return false;
      if (q && !`${l.action} ${l.recordId} ${l.reason} ${l.updatedValue}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [activityLogs, query, moduleFilter]);

  return (
    <JudgeShell
      pageTitle="History & Audit"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "History & Audit" }]}
    >
      <JudgeIntro
        eyebrow="Traceable Ledger"
        title="Evaluation History &amp; Audit Trail"
        description="Chronological record of submissions, locks, reopen approvals, COI declarations, rubric updates, and controlled feedback dispatches synced with Admin."
      />
      <JudgeBanner />

      <JudgeCard className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter audit records by ID, action, or reason..."
            className="pl-9"
          />
        </div>
        <select
          aria-label="Filter by module"
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="h-9 rounded-lg border border-slate-400/22 bg-[#07090F] px-3 text-xs text-[#F4F4F5]"
        >
          <option value="All">All Jury Modules</option>
          <option value="Judge Portal">Judge Portal</option>
          <option value="Evaluation">Evaluation</option>
          <option value="COI Manager">COI Manager</option>
          <option value="Feedback Controls">Feedback Controls</option>
        </select>
      </JudgeCard>

      <JudgeCard className="overflow-x-auto p-5">
        <h3 className="mb-3 font-heading text-sm font-semibold text-[#F4F4F5]">
          Evaluation Snapshot ({evaluations.length})
        </h3>
        <table className="w-full min-w-[600px] text-left text-xs">
          <thead className="border-b border-slate-400/15 font-mono text-[10px] text-[#94A3B8] uppercase">
            <tr>
              <th className="py-2">Eval ID</th>
              <th className="py-2">Round</th>
              <th className="py-2">Team / Judge</th>
              <th className="py-2">Total</th>
              <th className="py-2">Status</th>
              <th className="py-2">Last Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {evaluations.map((ev) => (
              <tr key={ev.id}>
                <td className="py-2.5 font-mono text-[#EF4444]">{ev.id}</td>
                <td className="py-2.5 font-mono uppercase">{ev.round ?? "online"}</td>
                <td className="py-2.5">{ev.teamId} · {ev.judgeId}</td>
                <td className="py-2.5 font-mono">{ev.conflictOfInterest ? "COI" : ev.total}</td>
                <td className="py-2.5"><JudgeBadge label={ev.status ?? "Submitted"} /></td>
                <td className="py-2.5 font-mono text-[10px] text-[#94A3B8]">{ev.evaluatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </JudgeCard>

      <JudgeCard className="p-5">
        <h3 className="mb-3 font-heading text-sm font-semibold text-[#F4F4F5]">
          Audit Events ({judgeAudit.length})
        </h3>
        {judgeAudit.length === 0 ? (
          <p className="text-xs text-[#94A3B8]">
            No matching audit events recorded yet. Perform any scoring, lock, COI, or feedback action to populate the ledger.
          </p>
        ) : (
          <div className="divide-y divide-white/5">
            {judgeAudit.map((l) => (
              <div key={l.id} className="space-y-1 py-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <JudgeBadge label={l.module} />
                    <span className="font-semibold text-[#F4F4F5]">{l.action}</span>
                    <span className="font-mono text-[10px] text-[#94A3B8]">{l.recordId}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#94A3B8]">{l.timestamp}</span>
                </div>
                <p className="text-[#CBD5E1]">
                  {l.previousValue} → <strong className="text-[#F4F4F5]">{l.updatedValue}</strong> · {l.reason}
                </p>
              </div>
            ))}
          </div>
        )}
      </JudgeCard>
    </JudgeShell>
  );
}
