"use client";

import { useState } from "react";
import { Bus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerTransportPage() {
  const { buses, teams, assignTeamToBus, upsertBus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [selectedTeam, setSelectedTeam] = useState(teams[0]?.id ?? "");

  return (
    <OrganizerShell
      pageTitle="Transportation"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Transportation" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Vathar Shuttle Ops
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">College Bus Transportation</h2>
      </div>
      <ManagementNotification
        tone="warning"
        title="Proposed / TBA"
        message="Exact bus departure & arrival timings and coordinator phone numbers remain TBA until campus approval."
      />

      <ManagementCard className="flex flex-wrap items-center gap-3 p-4">
        <span className="text-xs font-semibold text-[#0F172A]">Select Team to Board:</span>
        <select
          aria-label="Team for bus assignment"
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="h-9 rounded-[10px] border border-[#CBD5E1] bg-white px-3 text-xs"
        >
          {teams.map((t) => (
            <option key={t.id} value={t.id}>
              {t.id} — {t.name} ({t.memberIds.length} seats)
            </option>
          ))}
        </select>
      </ManagementCard>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {buses.map((b) => {
          const usedSeats = b.assignedTeamIds.reduce(
            (sum, tid) => sum + (teams.find((t) => t.id === tid)?.memberIds.length ?? 1),
            0
          );
          const pct = Math.min(100, Math.round((usedSeats / Math.max(1, b.capacity)) * 100));
          return (
            <ManagementCard key={b.id} className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#F97316]">
                    <Bus className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="mgmt-heading text-sm">{b.busNumber}</h3>
                    <p className="text-[11px] text-[#64748B]">{b.route}</p>
                  </div>
                </div>
                <ManagementStatusBadge label={b.status} />
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F8FAFC] p-3 text-xs">
                <span>Pickup: <strong>{b.pickupLocation}</strong></span>
                <span>Reporting: <strong>{b.reportingTime}</strong></span>
                <span>Seats Used: <strong>{usedSeats} / {b.capacity}</strong></span>
                <span>Coordinator: <strong>{b.coordinator}</strong></span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
                <div className="h-full rounded-full bg-[#1D4ED8]" style={{ width: `${pct}%` }} />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const res = assignTeamToBus(b.id, selectedTeam);
                    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                  }}
                  className="cursor-pointer rounded-[10px] bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
                >
                  Assign Selected Team
                </button>
                <button
                  type="button"
                  onClick={() => {
                    upsertBus({
                      ...b,
                      status: b.status === "Scheduled" ? "Boarding" : b.status === "Boarding" ? "Departed" : "Arrived",
                    });
                  }}
                  className="cursor-pointer rounded-[10px] border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-semibold text-[#475569]"
                >
                  Advance Boarding Status
                </button>
              </div>
              <p className="text-[11px] text-[#64748B]">
                Passenger Manifest: {b.assignedTeamIds.length ? b.assignedTeamIds.join(", ") : "None assigned"}
              </p>
            </ManagementCard>
          );
        })}
      </div>
    </OrganizerShell>
  );
}
