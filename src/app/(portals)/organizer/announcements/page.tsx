"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AnnouncementAudience } from "@/types/admin";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementModal,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerAnnouncementsPage() {
  const { announcements, upsertAnnouncement } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState<AnnouncementAudience>("Volunteers");
  const [priority, setPriority] = useState<"Normal" | "Important" | "Urgent">("Normal");

  return (
    <OrganizerShell
      pageTitle="Announcements"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Announcements" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Internal Broadcasts
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">Announcements &amp; Drafts</h2>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-3.5 w-3.5" />
          Draft Announcement
        </button>
      </div>
      <ManagementNotification
        tone="info"
        message="Committee announcements submit as Draft for Admin sign-off. Zero external SMS or emails are sent."
      />

      <div className="space-y-3">
        {announcements.map((a) => (
          <ManagementCard key={a.id} className="space-y-2 p-5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="mgmt-heading text-sm">{a.title}</h3>
              <ManagementStatusBadge label={a.priority} />
              <ManagementStatusBadge label={a.status} />
            </div>
            <p className="text-xs text-[#475569]">{a.body}</p>
            <p className="font-mono text-[10px] text-[#64748B]">Audience: {a.audience} · {a.createdAt}</p>
          </ManagementCard>
        ))}
      </div>

      <ManagementModal open={open} onClose={() => setOpen(false)} title="Draft Committee Announcement">
        <div className="space-y-3">
          <ManagementField label="Title *">
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <div className="grid grid-cols-2 gap-3">
            <ManagementField label="Audience">
              <select value={audience} onChange={(e) => setAudience(e.target.value as AnnouncementAudience)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                <option value="Volunteers">Volunteers</option>
                <option value="Organizers">Organizers</option>
                <option value="All participants">All participants</option>
                <option value="Shortlisted teams">Shortlisted teams</option>
              </select>
            </ManagementField>
            <ManagementField label="Priority">
              <select value={priority} onChange={(e) => setPriority(e.target.value as "Normal" | "Important" | "Urgent")} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                <option value="Normal">Normal</option>
                <option value="Important">Important</option>
                <option value="Urgent">Urgent</option>
              </select>
            </ManagementField>
          </div>
          <ManagementField label="Message *">
            <textarea rows={3} value={body} onChange={(e) => setBody(e.target.value)} className="w-full rounded-[10px] border border-[#CBD5E1] p-2.5 text-xs" />
          </ManagementField>
          <button
            type="button"
            disabled={!title.trim() || !body.trim()}
            onClick={() => {
              upsertAnnouncement({
                id: `ann-org-${Date.now().toString().slice(-4)}`,
                title: title.trim(),
                body: body.trim(),
                priority,
                audience,
                status: "Draft",
                scheduledFor: null,
                createdAt: new Date().toISOString().slice(0, 16).replace("T", " ") + " IST",
                readCount: 0,
              });
              setOpen(false);
              setTitle("");
              setBody("");
              showToast({ title: "Announcement draft sent for Admin review" });
            }}
            className="w-full cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white disabled:opacity-45"
          >
            Submit Draft for Approval
          </button>
        </div>
      </ManagementModal>
    </OrganizerShell>
  );
}
