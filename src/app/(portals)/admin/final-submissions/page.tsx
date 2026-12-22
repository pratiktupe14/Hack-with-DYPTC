"use client";

import { Lock, Unlock } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Button } from "@/components/ui/button";

export default function AdminFinalSubmissionsPage() {
  const { finalSubmissions, updateFinalSubmission } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  return (
    <AdminShell pageTitle="Final Submissions" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Final Submissions" }]}>
      <AdminIntro
        eyebrow="Round 2 Builds"
        title="Final Project Submissions"
        description="Review locked Round 2 builds, repository links, docs, versions, and evaluation status."
      />
      <AdminBanner />

      <div className="space-y-4">
        {finalSubmissions.map((fs) => (
          <AdminCard key={fs.id} accent={fs.locked ? "gold" : "cyan"} className="flex flex-col gap-4 p-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[#C2410C]">{fs.teamId} · v{fs.version}</span>
                <AdminBadge label={fs.evalStatus} />
                {fs.locked ? <AdminBadge label="Locked" /> : null}
              </div>
              <h3 className="mgmt-heading text-base font-semibold text-[#0F172A]">{fs.title}</h3>
              <p className="text-xs text-[#475569]">{fs.teamName} · Score: <strong className="font-mono text-[#1D4ED8]">{fs.finalScore ?? "Pending"}</strong></p>
              <p className="font-mono text-[10px] text-[#64748B]">
                Deck: {fs.deckName ?? "—"} · Arch: {fs.architectureDoc ?? "—"} · Docs: {fs.documentation ?? "—"}
              </p>
              <p className="text-[11px] text-[#64748B]">Updated: {fs.updatedAt}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => { updateFinalSubmission(fs.id, { locked: !fs.locked }); showToast({ title: `${fs.id} lock toggled` }); }}>
                {fs.locked ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                {fs.locked ? "Unlock" : "Lock"}
              </Button>
              <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => { updateFinalSubmission(fs.id, { evalStatus: "Evaluated" }); showToast({ title: "Marked evaluated (Demo)" }); }}>
                Mark Evaluated
              </Button>
            </div>
          </AdminCard>
        ))}
      </div>
    </AdminShell>
  );
}
