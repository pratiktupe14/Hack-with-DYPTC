"use client";

import { useState } from "react";
import { CheckCircle2, Search } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerVerifyPage() {
  const { participants, teams, payments, checkInParticipant, toggleParticipantDistribution } =
    useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const list = q
    ? participants.filter((p) =>
        `${p.id} ${p.fullName} ${p.college} ${p.teamId ?? ""}`.toLowerCase().includes(q)
      )
    : participants;

  return (
    <VolunteerShell
      pageTitle="Verify Participant"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Verify" }]}
    >
      <VolIntro
        eyebrow="Desk Verification"
        title="Participant Verification"
        description="Search participants, inspect registration/payment state (read-only), verify check-in, and issue welcome kits or badges."
      />
      <VolBanner />

      <VolCard className="p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, name, team, or college..."
            className="h-11 w-full rounded-xl border border-white/15 bg-[#060A18] pr-3 pl-9 text-xs text-white"
          />
        </div>
      </VolCard>

      <div className="space-y-3">
        {list.map((p) => {
          const team = teams.find((t) => t.id === p.teamId);
          const pay = payments.find((x) => x.teamId === p.teamId);
          return (
            <VolCard key={p.id} className="space-y-3 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] text-[#60A5FA]">{p.id}</span>
                  <h3 className="font-heading text-sm font-semibold text-white">{p.fullName}</h3>
                  <p className="text-[11px] text-[#94A3B8]">
                    {team ? `${team.name} · ${team.assignedRoom}/${team.assignedTable}` : "No team"} · {p.college}
                  </p>
                </div>
                <VolBadge label={p.checkedIn ? "Checked In" : "Pending"} />
              </div>
              <p className="font-mono text-[10px] text-[#CBD5E1]">
                Payment Lookup: {pay?.status ?? "not_eligible"} · Dietary: {p.dietary}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={p.checkedIn}
                  onClick={() => {
                    const res = checkInParticipant(p.id);
                    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-45"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {p.checkedIn ? "Checked In" : "Verify & Check In"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleParticipantDistribution(p.id, "kit")}
                  className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#CBD5E1]"
                >
                  {p.welcomeKitDistributed ? "Kit Issued ✓" : "Issue Kit"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleParticipantDistribution(p.id, "id")}
                  className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#CBD5E1]"
                >
                  {p.idCardDistributed ? "ID Issued ✓" : "Issue ID"}
                </button>
              </div>
            </VolCard>
          );
        })}
      </div>

      {/* Venue & Table Quick Assistance Lookup */}
      <VolCard accent="blue" className="space-y-3 p-5">
        <h3 className="font-heading text-sm font-semibold text-white">
          Venue &amp; Table Assistance Lookup
        </h3>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
          {teams.map((t) => (
            <div key={t.id} className="rounded-xl border border-white/10 bg-[#060A18]/80 p-3">
              <p className="font-mono text-[10px] text-[#60A5FA]">{t.id}</p>
              <p className="font-semibold text-white">{t.name}</p>
              <p className="text-[#CBD5E1]">{t.assignedBuilding} · {t.assignedRoom} · Table {t.assignedTable}</p>
              <p className="text-[10px] text-[#94A3B8]">Power: {t.powerNeeds}</p>
            </div>
          ))}
        </div>
      </VolCard>
    </VolunteerShell>
  );
}
