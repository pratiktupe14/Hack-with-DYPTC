"use client";

import { useState } from "react";
import { Plus, Send, Trash2 } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AnnouncementAudience } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

const AUDIENCES: AnnouncementAudience[] = ["All participants", "Team leaders", "Shortlisted teams", "Finalists", "Judges", "Mentors", "Organizers", "Volunteers"];

export default function AdminAnnouncementsPage() {
  const { announcements, upsertAnnouncement, deleteAnnouncement } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState<AnnouncementAudience>("All participants");
  const [priority, setPriority] = useState<"Normal" | "Important" | "Urgent">("Normal");

  const save = (status: "Draft" | "Published") => {
    if (!title.trim()) return;
    upsertAnnouncement({
      id: `ann-adm-${Date.now()}`,
      title: title.trim(),
      body: body.trim(),
      audience,
      priority,
      status,
      scheduledFor: null,
      createdAt: new Date().toISOString().slice(0, 16).replace("T", " ") + " IST",
      readCount: 0,
    });
    setOpen(false); setTitle(""); setBody("");
    showToast({ title: status === "Published" ? "Published to Participant Dashboard demo!" : "Saved as draft" });
  };

  return (
    <AdminShell pageTitle="Announcements" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Announcements" }]}>
      <AdminIntro
        eyebrow="Broadcast Comms"
        title="Announcement Management"
        description="Publishing syncs live into the Participant Dashboard notification feed. Zero real emails or SMS sent."
        actions={<Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" />Create Announcement</Button>}
      />
      <AdminBanner message="Email and push previews are simulated locally only." />

      <div className="space-y-3">
        {announcements.map((a) => (
          <AdminCard key={a.id} accent={a.status === "Published" ? "cyan" : "default"} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">{a.title}</h3>
                <AdminBadge label={a.priority} />
                <AdminBadge label={a.status} />
              </div>
              <p className="text-xs text-[#475569]">{a.body}</p>
              <p className="font-mono text-[10px] text-[#64748B]">Audience: {a.audience} · Demo Reads: {a.readCount} · {a.createdAt}</p>
            </div>
            <div className="flex shrink-0 gap-1.5">
              {a.status !== "Published" ? (
                <Button size="sm" variant="outline" onClick={() => { upsertAnnouncement({ ...a, status: "Published" }); showToast({ title: "Simulated publish complete" }); }}>
                  <Send className="h-3.5 w-3.5" />Publish
                </Button>
              ) : null}
              <Button size="sm" variant="outline" onClick={() => deleteAnnouncement(a.id)}><Trash2 className="h-3.5 w-3.5 text-[#DC2626]" /></Button>
            </div>
          </AdminCard>
        ))}
      </div>

      <Modal open={open} onOpenChange={setOpen} title="Compose Announcement (Demo)">
        <div className="space-y-3">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Headline *" />
          <Textarea rows={3} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Message content..." />
          <div className="grid grid-cols-2 gap-2">
            <select value={audience} onChange={(e) => setAudience(e.target.value as AnnouncementAudience)} className="h-9 rounded border border-input bg-white px-2 text-xs text-[#0F172A]">
              {AUDIENCES.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
            <select value={priority} onChange={(e) => setPriority(e.target.value as typeof priority)} className="h-9 rounded border border-input bg-white px-2 text-xs text-[#0F172A]">
              <option value="Normal">Normal</option><option value="Important">Important</option><option value="Urgent">Urgent</option>
            </select>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => save("Draft")}>Save Draft</Button>
            <Button className="flex-1 bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => save("Published")}>Simulate Publish</Button>
          </div>
        </div>
      </Modal>
    </AdminShell>
  );
}
