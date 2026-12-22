"use client";

import Image from "next/image";
import { useState } from "react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro, AdminKpi } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminFinalePage() {
  const { teams, participants, assignTeamFinaleSpace } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const finalists = teams.filter((t) => t.shortlistStatus === "Shortlisted");
  const confirmedCount = teams.filter((t) => t.finaleConfirmed).length;
  const checkedInCount = participants.filter((p) => p.checkedIn).length;

  const [drafts, setDrafts] = useState<Record<string, { b: string; r: string; t: string; p: string }>>({});

  return (
    <AdminShell pageTitle="Grand Finale Ops" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Grand Finale" }]}>
      <div className="relative overflow-hidden rounded-2xl border border-[#FF8C32]/35 bg-[#F8FAFC]">
        <Image src="/assets/images/environments/finale-dual-rift.jpg" alt="" fill sizes="100vw" className="object-cover opacity-40" />
        <div className="relative z-10 p-6 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#FF8C32] uppercase">Thanos &amp; Doctor Doom Ops</p>
          <h2 className="mt-1 font-bold text-2xl font-black text-[#0F172A] sm:text-3xl">GRAND FINALE COMMAND</h2>
          <p className="mt-1 text-sm text-[#475569]">{EVENT_CONFIG.grandFinaleDateLabel} · {EVENT_CONFIG.durationHours} Hours · Capacity target: ~{EVENT_CONFIG.expectedMetrics.offlineParticipants} offline participants.</p>
        </div>
      </div>

      <AdminIntro
        eyebrow="Offline Logistics"
        title="Room & Table Allocations"
        description="Assigning building/room/table for DEMO-TEAM-407 updates the Participant Grand Finale page directly."
      />
      <AdminBanner />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <AdminKpi label="Expected Offline" value={EVENT_CONFIG.expectedMetrics.offlineParticipants} hint="Planning target" accent="#F97316" />
        <AdminKpi label="Shortlisted Teams" value={finalists.length} accent="#1D4ED8" />
        <AdminKpi label="Confirmed Teams" value={confirmedCount} accent="#1D4ED8" />
        <AdminKpi label="Checked-In People" value={checkedInCount} accent="#CBD5E1" />
      </div>

      <div className="space-y-4">
        {finalists.map((tm) => {
          const d = drafts[tm.id] ?? { b: tm.assignedBuilding, r: tm.assignedRoom, t: tm.assignedTable, p: tm.powerNeeds };
          return (
            <AdminCard key={tm.id} accent="gold" className="space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs text-[#C2410C]">{tm.id}</span>
                  <h3 className="mgmt-heading text-base font-semibold text-[#0F172A]">{tm.name}</h3>
                </div>
                <AdminBadge label={tm.finaleConfirmed ? "Confirmed" : "Awaiting Confirm"} />
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
                <Input value={d.b} onChange={(e) => setDrafts((x) => ({ ...x, [tm.id]: { ...d, b: e.target.value } }))} placeholder="Building" />
                <Input value={d.r} onChange={(e) => setDrafts((x) => ({ ...x, [tm.id]: { ...d, r: e.target.value } }))} placeholder="Room / Hall" />
                <Input value={d.t} onChange={(e) => setDrafts((x) => ({ ...x, [tm.id]: { ...d, t: e.target.value } }))} placeholder="Table #" />
                <Input value={d.p} onChange={(e) => setDrafts((x) => ({ ...x, [tm.id]: { ...d, p: e.target.value } }))} placeholder="Power Needs" />
              </div>
              <Button
                size="sm"
                className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]"
                onClick={() => {
                  assignTeamFinaleSpace(tm.id, d.b, d.r, d.t, d.p);
                  showToast({ title: `Space assigned for ${tm.name}` });
                }}
              >
                Save Allocation
              </Button>
            </AdminCard>
          );
        })}
      </div>
    </AdminShell>
  );
}
