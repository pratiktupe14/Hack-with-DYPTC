"use client";

import { MessageSquare } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerMentorsPage() {
  const { mentors, upsertMentor } = useCommandStore();

  return (
    <OrganizerShell
      pageTitle="Mentor Coordination"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Mentors" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Advisory Logistics
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">
          Mentor Coordination ({mentors.length} / {EVENT_CONFIG.expectedMetrics.plannedMentors} Planned)
        </h2>
      </div>
      <ManagementNotification
        tone="info"
        message="Coordinate mentor availability and team booths here. There is intentionally no standalone Mentor Portal; mentors remain managed via Admin and Organizer modules."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mentors.map((m) => (
          <ManagementCard key={m.id} className="space-y-3 p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <div>
                  <span className="font-mono text-[10px] font-semibold text-[#1D4ED8]">{m.id}</span>
                  <h3 className="mgmt-heading text-sm">{m.name}</h3>
                </div>
              </div>
              <ManagementStatusBadge label={m.availability} />
            </div>
            <p className="text-xs text-[#64748B]">{m.organization} · {m.expertise.join(", ")}</p>
            <p className="text-xs text-[#475569]">
              Assigned Teams: <strong>{m.assignedTeamIds.join(", ") || "None"}</strong> · Sessions: {m.sessionsCompleted}
            </p>
            <button
              type="button"
              onClick={() =>
                upsertMentor({
                  ...m,
                  availability: m.availability === "Available" ? "In Session" : m.availability === "In Session" ? "Off Shift" : "Available",
                })
              }
              className="w-full cursor-pointer rounded-[10px] border border-[#1D4ED8]/30 bg-white py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
            >
              Cycle Availability Status
            </button>
          </ManagementCard>
        ))}
      </div>
    </OrganizerShell>
  );
}
