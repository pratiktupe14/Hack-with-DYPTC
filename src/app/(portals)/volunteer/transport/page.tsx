"use client";

import { useState } from "react";
import { Bus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VOLUNTEER_DEPT_PERMISSIONS } from "@/components/volunteer/volunteer-nav";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerTransportPage() {
  const { buses, teams, volunteers, volunteerPreferences, assignTeamToBus, upsertBus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const me = volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ?? volunteers[0];
  const canTransport = me ? VOLUNTEER_DEPT_PERMISSIONS[me.duty].canManageTransport : false;
  const [teamId, setTeamId] = useState(teams[0]?.id ?? "");

  return (
    <VolunteerShell
      pageTitle="Transportation"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Transportation" }]}
    >
      <VolIntro
        eyebrow="Vathar Shuttle Ops"
        title="Transportation Boarding"
        description="Manage boarding verification & bus seat assignments synced with Organizer & Admin. Exact timings remain TBA."
      />
      <VolBanner />

      {!canTransport ? <VolBadge label={`RBAC Locked: ${me?.duty ?? "Dept"} (View Only — requires Transportation or Crowd dept)`} /> : null}

      <VolCard className="flex flex-wrap items-center gap-3 p-4">
        <span className="text-xs text-[#CBD5E1]">Team to Board:</span>
        <select value={teamId} onChange={(e) => setTeamId(e.target.value)} className="h-10 rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white">
          {teams.map((t) => (
            <option key={t.id} value={t.id}>{t.id} — {t.name} ({t.memberIds.length} seats)</option>
          ))}
        </select>
      </VolCard>

      <div className="space-y-4">
        {buses.map((b) => {
          const used = b.assignedTeamIds.reduce(
            (sum, id) => sum + (teams.find((t) => t.id === id)?.memberIds.length ?? 1),
            0
          );
          return (
            <VolCard key={b.id} accent="blue" className="space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bus className="h-4 w-4 text-[#60A5FA]" />
                  <h3 className="font-heading text-sm font-semibold text-white">{b.busNumber}</h3>
                </div>
                <VolBadge label={b.status} />
              </div>
              <p className="text-xs text-[#CBD5E1]">{b.route} · Pickup: {b.pickupLocation} · {b.reportingTime}</p>
              <p className="font-mono text-xs text-[#60A5FA]">
                Seats: {used} / {b.capacity} · Manifest: {b.assignedTeamIds.join(", ") || "Empty"}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={!canTransport}
                  onClick={() => {
                    const res = assignTeamToBus(b.id, teamId);
                    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                  }}
                  className="cursor-pointer rounded-xl bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-45"
                >
                  Board Team
                </button>
                <button
                  type="button"
                  disabled={!canTransport}
                  onClick={() =>
                    upsertBus({
                      ...b,
                      status: b.status === "Scheduled" ? "Boarding" : b.status === "Boarding" ? "Departed" : "Arrived",
                    })
                  }
                  className="cursor-pointer rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#CBD5E1] disabled:opacity-45"
                >
                  Advance Status
                </button>
              </div>
            </VolCard>
          );
        })}
      </div>
    </VolunteerShell>
  );
}
