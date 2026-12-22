"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro, AdminKpi } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminJudgesPage() {
  const { judges, submissions, evaluations, upsertJudge, toggleJudgeActive } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("Pending Confirmation");
  const [expertise, setExpertise] = useState("Agentic AI");

  return (
    <AdminShell pageTitle="Judge Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Judges" }]}>
      <AdminIntro
        eyebrow="Evaluation Panel"
        title="Judge Management"
        description={`Configurable target: ${EVENT_CONFIG.expectedMetrics.plannedJudges} planned judges. Placeholder slots are clearly labeled — zero fabricated confirmed judges.`}
        actions={<Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" />Add Judge Slot</Button>}
      />
      <AdminBanner />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <AdminKpi label="Planned Target" value={EVENT_CONFIG.expectedMetrics.plannedJudges} accent="#F97316" />
        <AdminKpi label="Placeholder Slots" value={judges.length} accent="#1D4ED8" />
        <AdminKpi label="Active Slots" value={judges.filter((j) => j.active).length} accent="#CBD5E1" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {judges.map((j) => {
          const assigned = submissions.filter((s) => s.assignedJudgeIds.includes(j.id)).length;
          const done = evaluations.filter((e) => e.judgeId === j.id).length;
          return (
            <AdminCard key={j.id} className="flex flex-col justify-between gap-3 p-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[#C2410C]">{j.id}</span>
                  <AdminBadge label={j.active ? j.availability : "Inactive"} />
                </div>
                <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">{j.name}</h3>
                <p className="text-xs text-[#64748B]">{j.organization}</p>
                <p className="font-mono text-[10px] text-[#1D4ED8]">
                  Domains: {j.domains.join(", ")}
                </p>
                <p className="text-[11px] text-[#475569]">
                  Workload: {done} evaluated / {assigned} assigned
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={() => { toggleJudgeActive(j.id); showToast({ title: `${j.id} toggled` }); }}>
                {j.active ? "Set Inactive" : "Activate Slot"}
              </Button>
            </AdminCard>
          );
        })}
      </div>

      <Modal open={open} onOpenChange={setOpen} title="Add Judge Slot (Demo)">
        <div className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Slot label (e.g., Judge Slot #04)" />
          <Input value={org} onChange={(e) => setOrg(e.target.value)} placeholder="Organization" />
          <Input value={expertise} onChange={(e) => setExpertise(e.target.value)} placeholder="Expertise (comma separated)" />
          <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" disabled={!name.trim()} onClick={() => {
            upsertJudge({ id: `DEMO-JDG-0${judges.length + 1}`, name: name.trim(), organization: org, expertise: expertise.split(",").map((s) => s.trim()), domains: ["Agentic AI and Automation"], availability: "Available", active: true, conflictTeams: [], isDemoPlaceholder: true });
            setOpen(false); setName("");
            showToast({ title: "Judge slot added" });
          }}>Save Slot</Button>
        </div>
      </Modal>
    </AdminShell>
  );
}
