"use client";

import { useState } from "react";
import { LifeBuoy, PhoneCall } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

const DESKS = [
  { role: "Campus Help Desk (Main Atrium)", name: "Event Ops Lead (TBA)", phone: "TBA — Pending Confirmation" },
  { role: "First Aid & Medical Support", name: "Campus Infirmary Duty", phone: "TBA — Pending Confirmation" },
  { role: "Transportation Desk (Vathar)", name: "Transport Coordinator (TBA)", phone: "TBA — Pending Confirmation" },
  { role: "Power & Internet Escalation", name: "Technical Head (TBA)", phone: "TBA — Pending Confirmation" },
  { role: "Safety & Security", name: "Campus Security Post", phone: "TBA — Pending Confirmation" },
];

export default function VolunteerContactsPage() {
  const { volunteers, volunteerPreferences, createVolunteerSupportTicket } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const me = volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ?? volunteers[0];
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("Logistics");
  const [priority, setPriority] = useState<"Low" | "Normal" | "High">("Normal");

  return (
    <VolunteerShell
      pageTitle="Contacts & Support"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Contacts" }]}
    >
      <VolIntro
        eyebrow="Escalation Directory"
        title="Emergency Contacts &amp; Support Ticket"
        description={`Official desk directory for ${EVENT_CONFIG.institution}, ${EVENT_CONFIG.venue}. Zero phone numbers are fabricated — unapproved contacts remain TBA.`}
      />
      <VolBanner />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {DESKS.map((d) => (
          <VolCard key={d.role} accent="blue" className="flex items-start gap-3 p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
              <PhoneCall className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-heading text-sm font-semibold text-white">{d.role}</h3>
              <p className="text-xs text-[#CBD5E1]">{d.name}</p>
              <p className="mt-1 font-mono text-[11px] text-[#FCA5A5]">{d.phone}</p>
            </div>
          </VolCard>
        ))}
      </div>

      {/* Synced Volunteer Support Ticket Form */}
      <VolCard accent="red" className="space-y-3 p-5">
        <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-white">
          <LifeBuoy className="h-4 w-4 text-[#EF4444]" />
          Raise Support Ticket (Synced to Organizer &amp; Admin Inbox)
        </h3>
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Describe assistance needed..."
          className="h-10 w-full rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white"
        />
        <div className="flex flex-wrap gap-2.5">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-9 rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white">
            <option value="Logistics">Logistics</option>
            <option value="Technical">Technical</option>
            <option value="Venue">Venue</option>
            <option value="Registration">Registration</option>
          </select>
          <select value={priority} onChange={(e) => setPriority(e.target.value as "Low" | "Normal" | "High")} className="h-9 rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white">
            <option value="Low">Low</option><option value="Normal">Normal</option><option value="High">High</option>
          </select>
          <button
            type="button"
            disabled={subject.trim().length < 5}
            onClick={() => {
              createVolunteerSupportTicket({
                subject: subject.trim(),
                category,
                priority,
                reporterName: me?.name ?? "Volunteer",
              });
              setSubject("");
              showToast({ title: "Support ticket raised & synced to Admin/Organizer!" });
            }}
            className="cursor-pointer rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white disabled:opacity-45"
          >
            Submit Support Ticket
          </button>
        </div>
      </VolCard>
    </VolunteerShell>
  );
}
