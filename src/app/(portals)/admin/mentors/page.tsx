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

export default function AdminMentorsPage() {
  const { mentors, upsertMentor } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [expertise, setExpertise] = useState("Agentic Workflows");

  return (
    <AdminShell pageTitle="Mentor Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Mentors" }]}>
      <AdminIntro
        eyebrow="Advisory Roster"
        title="Mentor Management"
        description={`Configurable target: ${EVENT_CONFIG.expectedMetrics.plannedMentors} planned technical mentors.`}
        actions={<Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" />Add Mentor Slot</Button>}
      />
      <AdminBanner />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <AdminKpi label="Planned Target" value={EVENT_CONFIG.expectedMetrics.plannedMentors} accent="#F97316" />
        <AdminKpi label="Allocated Slots" value={mentors.length} accent="#1D4ED8" />
        <AdminKpi label="Sessions Logged" value={mentors.reduce((s, m) => s + m.sessionsCompleted, 0)} accent="#CBD5E1" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {mentors.map((m) => (
          <AdminCard key={m.id} className="space-y-2.5 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-[#C2410C]">{m.id}</span>
              <AdminBadge label={m.availability} />
            </div>
            <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">{m.name}</h3>
            <p className="text-xs text-[#64748B]">{m.organization} · Expertise: {m.expertise.join(", ")}</p>
            <p className="font-mono text-[10px] text-[#1D4ED8]">
              Teams: {m.assignedTeamIds.join(", ") || "Unassigned"} · Sessions: {m.sessionsCompleted}
            </p>
          </AdminCard>
        ))}
      </div>

      <Modal open={open} onOpenChange={setOpen} title="Add Mentor Slot (Demo)">
        <div className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Slot label (e.g., Mentor Slot #03)" />
          <Input value={expertise} onChange={(e) => setExpertise(e.target.value)} placeholder="Expertise" />
          <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" disabled={!name.trim()} onClick={() => {
            upsertMentor({ id: `DEMO-MNT-0${mentors.length + 1}`, name: name.trim(), organization: "Organization TBA", expertise: [expertise], domains: ["Agentic AI and Automation"], assignedTeamIds: [], availability: "Available", sessionsCompleted: 0, feedbackAvgLabel: "Pending", isDemoPlaceholder: true });
            setOpen(false); setName("");
            showToast({ title: "Mentor slot added" });
          }}>Save Slot</Button>
        </div>
      </Modal>
    </AdminShell>
  );
}
