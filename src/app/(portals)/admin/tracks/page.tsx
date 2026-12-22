"use client";

import { useState } from "react";
import { Archive, ArrowDown, ArrowUp, Plus, RotateCcw } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminTracksPage() {
  const { tracks, missions, teams, judges, mentors, upsertTrack, toggleTrackArchive, moveTrack } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [color, setColor] = useState("#1D4ED8");

  const sorted = [...tracks].sort((a, b) => a.order - b.order);

  return (
    <AdminShell pageTitle="Track Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Tracks" }]}>
      <AdminIntro
        eyebrow="Domain Architecture"
        title="Technology Tracks"
        description="Reorder domains, monitor problem/team/judge/mentor counts, archive or restore tracks."
        actions={
          <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}>
            <Plus className="h-3.5 w-3.5" />Add Track
          </Button>
        }
      />
      <AdminBanner />

      <div className="space-y-3">
        {sorted.map((t, i) => {
          const psCount = missions.filter((m) => m.domain === t.name).length;
          const teamCount = teams.filter((tm) => tm.trackId === t.id).length;
          const judgeCount = judges.filter((j) => j.domains.includes(t.name)).length;
          const mentorCount = mentors.filter((m) => m.domains.includes(t.name)).length;
          return (
            <AdminCard key={t.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-4 w-4 shrink-0 rounded-full" style={{ backgroundColor: t.color }} />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] text-[#C2410C]">#{t.order}</span>
                    <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">{t.name}</h3>
                    <AdminBadge label={t.archived ? "Archived" : "Visible"} />
                  </div>
                  <p className="text-xs text-[#64748B]">{t.description}</p>
                  <p className="mt-1 font-mono text-[10px] text-[#1D4ED8]">
                    Missions: {psCount} · Teams: {teamCount} · Judges: {judgeCount} · Mentors: {mentorCount}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <Button size="sm" variant="outline" disabled={i === 0} onClick={() => moveTrack(t.id, "up")} aria-label="Move up"><ArrowUp className="h-3.5 w-3.5" /></Button>
                <Button size="sm" variant="outline" disabled={i === sorted.length - 1} onClick={() => moveTrack(t.id, "down")} aria-label="Move down"><ArrowDown className="h-3.5 w-3.5" /></Button>
                <Button size="sm" variant="outline" onClick={() => { toggleTrackArchive(t.id); showToast({ title: `${t.name} updated` }); }}>
                  {t.archived ? <RotateCcw className="h-3.5 w-3.5" /> : <Archive className="h-3.5 w-3.5" />}
                  {t.archived ? "Restore" : "Archive"}
                </Button>
              </div>
            </AdminCard>
          );
        })}
      </div>

      <Modal open={open} onOpenChange={setOpen} title="Add Technology Track">
        <div className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Domain name *" />
          <Input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Short description" />
          <label className="flex items-center gap-2 text-xs text-[#475569]">
            Accent color:
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
          </label>
          <Button
            className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]"
            disabled={!name.trim()}
            onClick={() => {
              upsertTrack({ id: `trk-${Date.now()}`, name: name.trim(), description: desc.trim(), icon: "layers", color, visible: true, archived: false, order: tracks.length + 1 });
              setOpen(false); setName(""); setDesc("");
              showToast({ title: "Track added" });
            }}
          >
            Save Track
          </Button>
        </div>
      </Modal>
    </AdminShell>
  );
}
