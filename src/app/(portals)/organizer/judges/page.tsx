"use client";

import { Gavel, Lock } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerJudgesPage() {
  const { judges, submissions, evaluations } = useCommandStore();

  return (
    <OrganizerShell
      pageTitle="Judge Coordination"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Judges" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Room &amp; Slot Logistics Only
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">
          Judge Coordination ({judges.length} / {EVENT_CONFIG.expectedMetrics.plannedJudges} Planned)
        </h2>
      </div>
      <ManagementNotification
        tone="warning"
        title="Confidentiality Enforced"
        message="Organizers coordinate rooms, schedules, and completion counts only. Confidential scores, private judge notes, and result publication are strictly restricted to the Judge and Admin portals."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {judges.map((j) => {
          const assigned = submissions.filter((s) => s.assignedJudgeIds.includes(j.id)).length;
          const completed = evaluations.filter((e) => e.judgeId === j.id && (e.status === "Submitted" || e.status === "Locked")).length;
          return (
            <ManagementCard key={j.id} className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
                    <Gavel className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] font-semibold text-[#1D4ED8]">{j.id}</span>
                    <h3 className="mgmt-heading text-sm">{j.name}</h3>
                  </div>
                </div>
                <ManagementStatusBadge label={j.active ? j.availability : "Unavailable"} />
              </div>
              <p className="text-xs text-[#64748B]">{j.organization} · {j.domains.join(", ")}</p>
              <div className="rounded-xl bg-[#F8FAFC] p-3 text-xs text-[#475569]">
                <p>Assigned Slots: <strong className="text-[#0F172A]">{assigned}</strong></p>
                <p>Completion Count: <strong className="text-[#1D4ED8]">{completed} completed</strong></p>
                <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#C2410C]">
                  <Lock className="h-3 w-3" /> Scores &amp; private notes hidden
                </p>
              </div>
            </ManagementCard>
          );
        })}
      </div>
    </OrganizerShell>
  );
}
