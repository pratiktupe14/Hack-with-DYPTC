"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { ShortlistAdminStatus } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export default function AdminShortlistingPage() {
  const {
    teams,
    evaluations,
    shortlistCapacity,
    shortlistThreshold,
    eventConfig,
    setShortlistConfig,
    setTeamShortlist,
    publishShortlistSimulation,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [publishOpen, setPublishOpen] = useState(false);

  const ranked = teams
    .map((t) => {
      const evs = evaluations.filter((e) => e.teamId === t.id);
      const avg = evs.length ? Math.round((evs.reduce((a, b) => a + b.total, 0) / evs.length) * 10) / 10 : null;
      return { ...t, avg };
    })
    .sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1));

  return (
    <AdminShell pageTitle="Shortlisting Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Shortlisting" }]}>
      <AdminIntro
        eyebrow="Selection Engine"
        title="Shortlisting Management"
        description="Configurable shortlist capacity and score thresholds (never hardcoded). Shortlisting DEMO-TEAM-407 unlocks payment inside the Participant Dashboard."
        actions={
          <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setPublishOpen(true)}>
            <Send className="h-3.5 w-3.5" />{eventConfig.shortlistPublished ? "Published (Simulated)" : "Simulate Publish"}
          </Button>
        }
      />
      <AdminBanner />

      <AdminCard className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-3">
        <label className="space-y-1 text-xs">
          <span className="text-[#475569]">Shortlist Capacity (Configurable)</span>
          <Input type="number" value={shortlistCapacity} onChange={(e) => setShortlistConfig(Number(e.target.value), shortlistThreshold)} />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[#475569]">Score Threshold (/100)</span>
          <Input type="number" value={shortlistThreshold} onChange={(e) => setShortlistConfig(shortlistCapacity, Number(e.target.value))} />
        </label>
        <div className="flex items-end">
          <p className="font-mono text-xs text-[#1D4ED8]">
            Currently Shortlisted: {teams.filter((t) => t.shortlistStatus === "Shortlisted").length} / {shortlistCapacity}
          </p>
        </div>
      </AdminCard>

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[700px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="py-2">Team</th><th className="py-2">Avg Demo Score</th><th className="py-2">Threshold</th><th className="py-2">Status</th><th className="py-2 text-right">Decision</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {ranked.map((t) => (
              <tr key={t.id}>
                <td className="py-3"><span className="font-mono text-[#C2410C]">{t.id}</span> · {t.name}</td>
                <td className="py-3 font-mono text-[#1D4ED8]">{t.avg ?? "Unscored"}</td>
                <td className="py-3">{t.avg !== null ? (t.avg >= shortlistThreshold ? <AdminBadge label="Meets" /> : <AdminBadge label="Below" />) : <AdminBadge label="Pending" />}</td>
                <td className="py-3"><AdminBadge label={t.shortlistStatus} /></td>
                <td className="py-3 text-right">
                  <select
                    aria-label={`Shortlist decision for ${t.id}`}
                    value={t.shortlistStatus}
                    onChange={(e) => {
                      setTeamShortlist(t.id, e.target.value as ShortlistAdminStatus, "Admin shortlist decision");
                      showToast({ title: `${t.id} -> ${e.target.value}` });
                    }}
                    className="h-8 rounded border border-[#E2E8F0] bg-white px-2 font-mono text-[10px] text-[#0F172A]"
                  >
                    {["Pending", "Shortlisted", "Waitlisted", "Not Shortlisted", "Disqualified"].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <ConfirmationDialog
        open={publishOpen}
        onOpenChange={setPublishOpen}
        title="Simulate Shortlist Publication?"
        description="Updates only local demo state. Public /shortlisted remains unchanged."
        confirmLabel="Confirm Simulate"
        onConfirm={() => {
          publishShortlistSimulation();
          setPublishOpen(false);
          showToast({ title: "Shortlist publication simulated" });
        }}
      />
    </AdminShell>
  );
}
