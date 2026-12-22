"use client";

import { useState } from "react";
import { Download, Send, Trophy } from "lucide-react";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { formatINR } from "@/lib/utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export default function AdminResultsPage() {
  const { prizeAllocations, teams, eventConfig, updatePrizeAllocation, publishResultsSimulation } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const totalAllocated = prizeAllocations.reduce((s, p) => s + Number(p.amountINR || 0), 0);
  const overPool = totalAllocated > eventConfig.prizePoolINR;

  return (
    <AdminShell pageTitle="Results & Prizes" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Results" }]}>
      <AdminIntro
        eyebrow="Championship Ledger"
        title="Results & Prize Distribution"
        description={`Total prize allocations are validated against the configured cash prize pool (${formatINR(eventConfig.prizePoolINR)}).`}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => exportRowsToCsv("HWD2027-DEMO-Results.csv", ["Award", "Category", "Amount INR", "Winner Team"], prizeAllocations.map((p) => [p.label, p.category, p.amountINR, p.winnerTeamId ?? "Pending"]))}>
              <Download className="h-3.5 w-3.5" />Export Results
            </Button>
            <Button size="sm" disabled={overPool} className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setConfirmOpen(true)}>
              <Send className="h-3.5 w-3.5" />{eventConfig.resultsPublished ? "Published (Demo)" : "Simulate Publish"}
            </Button>
          </div>
        }
      />
      <AdminBanner message="Public /results stays strictly unpublished until approved official winners are announced." />

      <div className={`rounded-lg border px-4 py-2.5 text-xs ${overPool ? "border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]" : "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]"}`}>
        Allocated: <strong>{formatINR(totalAllocated)}</strong> / Pool Cap: <strong>{formatINR(eventConfig.prizePoolINR)}</strong> {overPool ? "— EXCEEDS POOL!" : "— Within pool"}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {prizeAllocations.map((p) => (
          <AdminCard key={p.id} accent="gold" className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-[#C2410C]" />
                <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">{p.label}</h3>
              </div>
              <AdminBadge label={p.category} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Input type="number" value={p.amountINR} onChange={(e) => updatePrizeAllocation(p.id, { amountINR: Number(e.target.value) })} />
              <select
                value={p.winnerTeamId ?? ""}
                onChange={(e) => updatePrizeAllocation(p.id, { winnerTeamId: e.target.value || null })}
                className="h-9 rounded border border-input bg-white px-2 text-xs text-[#0F172A]"
              >
                <option value="">Unassigned</option>
                {teams.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          </AdminCard>
        ))}
      </div>

      <ConfirmationDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Simulate Result Publication?"
        description="Marks results published ONLY inside the local admin demo store. Public /results remains untouched."
        confirmLabel="Confirm Simulate Publish"
        onConfirm={() => {
          publishResultsSimulation();
          setConfirmOpen(false);
          showToast({ title: "Results publication simulated" });
        }}
      />
    </AdminShell>
  );
}
