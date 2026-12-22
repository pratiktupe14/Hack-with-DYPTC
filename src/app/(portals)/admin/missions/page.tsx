"use client";

import { useState } from "react";
import { Copy, Download, Plus, Sparkles } from "lucide-react";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AdminMission, MissionVisibilityStatus } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminMissionsPage() {
  const { missions, teams, upsertMission, duplicateMission, setMissionStatus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [editing, setEditing] = useState<AdminMission | null>(null);

  const startNew = () =>
    setEditing({
      id: `DEMO-PS-${Math.floor(10 + Math.random() * 89)}`,
      code: `DEMO-NEW-${Math.floor(10 + Math.random() * 89)}`,
      title: "",
      domain: "Agentic AI and Automation",
      industryPartner: "Pending Confirmation",
      description: "",
      background: "",
      objectives: "",
      expectedSolution: "",
      agenticRequirements: "",
      constraints: "",
      deliverables: "",
      criteria: "",
      resources: "/rules",
      difficulty: "Core",
      capacity: 100,
      releaseDate: "TBA",
      status: "Draft",
    });

  const exportCsv = () => {
    exportRowsToCsv(
      "HWD2027-DEMO-Missions.csv",
      ["ID", "Code", "Title", "Domain", "Difficulty", "Capacity", "Status", "Teams Selected"],
      missions.map((m) => [
        m.id,
        m.code,
        m.title,
        m.domain,
        m.difficulty,
        m.capacity,
        m.status,
        teams.filter((t) => t.selectedMissionId === m.id).length,
      ])
    );
    showToast({ title: "Missions exported to CSV" });
  };

  return (
    <AdminShell pageTitle="Problem Statements" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Missions" }]}>
      <AdminIntro
        eyebrow="Challenge Registry"
        title="Problem Statement Management"
        description="CRUD, duplicate, schedule, publish/unpublish demo briefs. Public /missions remains isolated as Revealing Soon."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={exportCsv}><Download className="h-3.5 w-3.5" />Export CSV</Button>
            <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={startNew}><Plus className="h-3.5 w-3.5" />New Problem</Button>
          </div>
        }
      />
      <AdminBanner message="Unpublished briefs stay isolated from public /missions. Publishing unlocks the Participant Dashboard demo." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {missions.map((m) => {
          const count = teams.filter((t) => t.selectedMissionId === m.id).length;
          return (
            <AdminCard key={m.id} accent={m.status === "Published" ? "cyan" : "default"} className="flex flex-col justify-between gap-4 p-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[#1D4ED8]">{m.code} · {m.difficulty}</span>
                  <AdminBadge label={m.status} />
                </div>
                <h3 className="mgmt-heading text-base font-semibold text-[#0F172A]">{m.title}</h3>
                <p className="text-xs text-[#64748B]">{m.domain} · Partner: {m.industryPartner}</p>
                <p className="text-xs text-[#475569]">{m.description}</p>
                <p className="font-mono text-[10px] text-[#C2410C]">
                  Teams Selected: {count} / {m.capacity} · Release: {m.releaseDate}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-3">
                <Button size="sm" variant="outline" onClick={() => setEditing(m)}>Edit</Button>
                <Button size="sm" variant="outline" onClick={() => { duplicateMission(m.id); showToast({ title: "Mission duplicated as Draft" }); }}>
                  <Copy className="h-3 w-3" />Duplicate
                </Button>
                <select
                  aria-label={`Change status for ${m.code}`}
                  value={m.status}
                  onChange={(e) => {
                    setMissionStatus(m.id, e.target.value as MissionVisibilityStatus);
                    showToast({ title: `${m.code} -> ${e.target.value}` });
                  }}
                  className="ml-auto h-8 rounded border border-[#E2E8F0] bg-white px-2 font-mono text-[10px] text-[#0F172A]"
                >
                  {["Draft", "Locked", "Scheduled", "Published", "Archived"].map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
            </AdminCard>
          );
        })}
      </div>

      <Modal open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)} title={editing?.title ? "Edit Problem Statement" : "Create Demo Problem"}>
        {editing ? (
          <div className="max-h-[70vh] space-y-3 overflow-y-auto pr-1">
            <Input value={editing.code} onChange={(e) => setEditing({ ...editing, code: e.target.value })} placeholder="Code" />
            <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Title *" />
            <Input value={editing.domain} onChange={(e) => setEditing({ ...editing, domain: e.target.value })} placeholder="Domain" />
            <Textarea rows={2} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} placeholder="Problem description" />
            <Textarea rows={2} value={editing.deliverables} onChange={(e) => setEditing({ ...editing, deliverables: e.target.value })} placeholder="Expected deliverables" />
            <div className="grid grid-cols-2 gap-2">
              <select value={editing.difficulty} onChange={(e) => setEditing({ ...editing, difficulty: e.target.value as AdminMission["difficulty"] })} className="h-9 rounded border border-input bg-white px-2 text-xs text-[#0F172A]">
                <option value="Core">Core</option><option value="Advanced">Advanced</option><option value="Frontier">Frontier</option>
              </select>
              <Input type="number" value={editing.capacity} onChange={(e) => setEditing({ ...editing, capacity: Number(e.target.value) })} placeholder="Capacity" />
            </div>
            <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" disabled={!editing.title.trim()} onClick={() => { upsertMission(editing); setEditing(null); showToast({ title: "Mission saved locally" }); }}>
              <Sparkles className="h-3.5 w-3.5" />Save Problem Statement
            </Button>
          </div>
        ) : null}
      </Modal>
    </AdminShell>
  );
}
