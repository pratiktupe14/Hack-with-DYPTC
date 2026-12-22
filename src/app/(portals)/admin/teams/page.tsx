"use client";

import { useState } from "react";
import { Ban, Plus, RotateCcw } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro, ConfirmReasonModal } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminTeamsPage() {
  const { teams, missions, upsertTeam, disqualifyTeam, restoreTeam, updateTeamStatus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const [college, setCollege] = useState("");
  const [dqTarget, setDqTarget] = useState<string | null>(null);

  const handleCreate = () => {
    if (!name.trim()) return;
    upsertTeam({
      id: `DEMO-TEAM-${Math.floor(100 + Math.random() * 899)}`,
      name: name.trim(),
      leaderId: `DEMO-PART-${Math.floor(100 + Math.random() * 899)}`,
      leaderName: leaderName.trim() || "Demo Leader",
      college: college.trim() || "Demo College",
      state: "Maharashtra",
      memberIds: [],
      trackId: "trk-ai",
      selectedMissionId: null,
      registrationStatus: "Approved",
      shortlistStatus: "Pending",
      paymentStatus: "not_eligible",
      disqualifiedReason: null,
      finaleConfirmed: false,
      assignedBuilding: "TBA",
      assignedRoom: "TBA",
      assignedTable: "TBA",
      powerNeeds: "Standard",
      createdAt: new Date().toISOString().slice(0, 10),
      history: ["Created by demo admin"],
    });
    setCreateOpen(false);
    setName(""); setLeaderName(""); setCollege("");
    showToast({ title: "Demo team created" });
  };

  return (
    <AdminShell pageTitle="Team Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Teams" }]}>
      <AdminIntro
        eyebrow="Roster Operations"
        title="Team Management"
        description="Manage registrations, selected missions, eligibility status, disqualifications, and team history."
        actions={
          <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setCreateOpen(true)}>
            <Plus className="h-3.5 w-3.5" />Create Demo Team
          </Button>
        }
      />
      <AdminBanner />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {teams.map((t) => {
          const mission = missions.find((m) => m.id === t.selectedMissionId);
          return (
            <AdminCard key={t.id} accent={t.shortlistStatus === "Disqualified" ? "critical" : "default"} className="flex flex-col justify-between gap-4 p-5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#C2410C]">{t.id}</span>
                  <div className="flex flex-wrap gap-1.5">
                    <AdminBadge label={t.registrationStatus} />
                    <AdminBadge label={t.shortlistStatus} />
                  </div>
                </div>
                <h3 className="mgmt-heading text-base font-semibold text-[#0F172A]">{t.name}</h3>
                <p className="text-xs text-[#475569]">Leader: {t.leaderName} · {t.college}, {t.state}</p>
                <p className="font-mono text-[11px] text-[#1D4ED8]">
                  Mission: {mission ? `${mission.code}` : "Unselected"} · Members: {t.memberIds.length} · Payment: {t.paymentStatus}
                </p>
                {t.disqualifiedReason ? (
                  <p className="text-xs text-[#DC2626]">Disqualified: {t.disqualifiedReason}</p>
                ) : null}
                <p className="text-[11px] text-[#64748B]">Latest: {t.history[0] ?? "—"}</p>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-3">
                <Button size="sm" variant="outline" onClick={() => { updateTeamStatus(t.id, "Approved", "Admin team approval"); showToast({ title: `${t.id} approved` }); }}>
                  Approve
                </Button>
                {t.shortlistStatus === "Disqualified" ? (
                  <Button size="sm" variant="outline" onClick={() => { restoreTeam(t.id); showToast({ title: `${t.id} restored` }); }}>
                    <RotateCcw className="h-3.5 w-3.5" />Restore
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" className="border-[#EF4444]/40 text-[#DC2626]" onClick={() => setDqTarget(t.id)}>
                    <Ban className="h-3.5 w-3.5" />Disqualify
                  </Button>
                )}
              </div>
            </AdminCard>
          );
        })}
      </div>

      <Modal open={createOpen} onOpenChange={setCreateOpen} title="Create Demo Team">
        <div className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Team Name *" />
          <Input value={leaderName} onChange={(e) => setLeaderName(e.target.value)} placeholder="Leader Name" />
          <Input value={college} onChange={(e) => setCollege(e.target.value)} placeholder="College Name" />
          <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={handleCreate}>Save Team</Button>
        </div>
      </Modal>

      <ConfirmReasonModal
        open={Boolean(dqTarget)}
        onOpenChange={(o) => !o && setDqTarget(null)}
        title={`Disqualify ${dqTarget ?? ""}?`}
        description="Requires a documented reason recorded inside Activity Logs."
        confirmLabel="Disqualify"
        destructive
        onConfirm={(reason) => {
          if (dqTarget) {
            disqualifyTeam(dqTarget, reason);
            showToast({ title: `${dqTarget} disqualified`, variant: "error" });
          }
          setDqTarget(null);
        }}
      />
    </AdminShell>
  );
}
