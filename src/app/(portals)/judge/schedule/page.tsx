"use client";

import { Calendar, MapPin } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
} from "@/components/judge/judge-primitives";

const SCHEDULE_BLOCKS = [
  {
    id: "blk-r1",
    phase: "Round 1 — Online Preliminary",
    dateLabel: "Dates TBA",
    items: [
      { title: "Judge Onboarding & Rubric Calibration", time: "TBA", status: "Pending" },
      { title: "Online Proposal Evaluation Window", time: "TBA", status: "Pending" },
      { title: "COI Reconciliation & Shortlist Lock", time: "TBA", status: "Pending" },
    ],
  },
  {
    id: "blk-d1",
    phase: "Day 1 — 19 February 2027 (Grand Finale)",
    dateLabel: "Venue: Talsande, Kolhapur",
    items: [
      { title: "Jury Reporting & Briefing Room Check-In", time: "Timing TBA", status: "Scheduled" },
      { title: "Checkpoint #1 — Architecture & Problem Fit", time: "Timing TBA", status: "Pending" },
      { title: "Checkpoint #2 — Autonomous Agent Progress", time: "Timing TBA", status: "Pending" },
    ],
  },
  {
    id: "blk-d2",
    phase: "Day 2 — 20 February 2027 (Grand Finale)",
    dateLabel: `${EVENT_CONFIG.durationHours}-Hour Finish & Awards`,
    items: [
      { title: "Final Live Demo Rounds (Hall A / B)", time: "Timing TBA", status: "Pending" },
      { title: "Panel Deliberation & Score Lock", time: "Timing TBA", status: "Pending" },
      { title: "Valedictory & Award Presentation", time: "Timing TBA", status: "Pending" },
    ],
  },
];

export default function JudgeSchedulePage() {
  const { teams } = useCommandStore();
  const allocated = teams.filter((t) => t.shortlistStatus === "Shortlisted");

  return (
    <JudgeShell
      pageTitle="Judging Schedule"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Judging Schedule" }]}
    >
      <JudgeIntro
        eyebrow="Evaluation Timeline"
        title="Judging Schedule &amp; Room Allocation"
        description="Confirmed finale dates only (19–20 February 2027). Granular hour-by-hour judging timings remain TBA until approved by E-Cell DYPTC."
      />
      <JudgeBanner message="No unapproved clock timings are fabricated here. Table assignments sync from Admin → Grand Finale." />

      <div className="space-y-5">
        {SCHEDULE_BLOCKS.map((blk) => (
          <JudgeCard key={blk.id} className="space-y-3 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/15 pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#EF4444]" />
                <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">{blk.phase}</h3>
              </div>
              <span className="font-mono text-[10px] text-[#94A3B8]">{blk.dateLabel}</span>
            </div>
            <div className="divide-y divide-white/5">
              {blk.items.map((it) => (
                <div key={it.title} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                  <span className="text-[#F4F4F5]">{it.title}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#94A3B8]">{it.time}</span>
                    <JudgeBadge label={it.status} />
                  </div>
                </div>
              ))}
            </div>
          </JudgeCard>
        ))}
      </div>

      <JudgeCard className="p-5">
        <h3 className="mb-3 flex items-center gap-2 font-heading text-sm font-semibold text-[#F4F4F5]">
          <MapPin className="h-4 w-4 text-[#EF4444]" />
          Shortlisted Demo Tables (Synced from Admin)
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {allocated.map((t) => (
            <div key={t.id} className="rounded-lg border border-slate-400/15 bg-[#0C101A]/85 p-3.5 text-xs">
              <p className="font-mono text-[10px] text-[#EF4444]">{t.id}</p>
              <p className="mt-0.5 font-semibold text-[#F4F4F5]">{t.name}</p>
              <p className="mt-1 text-[#CBD5E1]">
                {t.assignedBuilding} · {t.assignedRoom} · Table {t.assignedTable}
              </p>
            </div>
          ))}
        </div>
      </JudgeCard>
    </JudgeShell>
  );
}
