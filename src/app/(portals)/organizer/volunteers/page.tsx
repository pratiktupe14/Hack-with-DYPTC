"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { VolunteerDutyCategory } from "@/types/admin";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementModal,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

const DUTIES: VolunteerDutyCategory[] = [
  "Registration desk",
  "Technical support",
  "Hospitality",
  "Food distribution",
  "Transportation",
  "Venue coordination",
  "Photography",
  "Stage management",
  "Crowd management",
];

export default function OrganizerVolunteersPage() {
  const { volunteers, upsertVolunteerSafe, toggleVolunteerAttendance } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    department: "CSE",
    duty: "Registration desk" as VolunteerDutyCategory,
    location: "Main Atrium",
    shift: "Shift A (Timing TBA)",
    coordinator: "Event Ops Lead",
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const res = upsertVolunteerSafe({
      id: `DEMO-VOL-${Math.floor(10 + Math.random() * 89)}`,
      ...form,
      present: false,
      taskCompleted: false,
    });
    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
    if (res.ok) {
      setOpen(false);
      setForm((p) => ({ ...p, name: "" }));
    }
  };

  return (
    <OrganizerShell
      pageTitle="Volunteer Management"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Volunteers" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Crew Coordination
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">Volunteer Roster &amp; Shifts</h2>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
        >
          <Plus className="h-3.5 w-3.5" />
          Assign Volunteer
        </button>
      </div>

      <ManagementNotification
        tone="info"
        message="Shared volunteer roster syncs directly with Admin and prevents overlapping shifts for the same volunteer name. Dedicated Volunteer Portal ships in Phase 10."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {volunteers.map((v) => (
          <ManagementCard key={v.id} className="space-y-3 p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] font-semibold text-[#1D4ED8]">{v.id}</span>
                <h3 className="mgmt-heading text-sm">{v.name}</h3>
                <p className="text-[11px] text-[#64748B]">{v.department} · Reports to {v.coordinator}</p>
              </div>
              <ManagementStatusBadge label={v.present ? "Active" : "Pending"} />
            </div>
            <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3 text-xs text-[#475569]">
              <p><strong className="text-[#0F172A]">Duty:</strong> {v.duty}</p>
              <p><strong className="text-[#0F172A]">Location:</strong> {v.location}</p>
              <p><strong className="text-[#0F172A]">Shift:</strong> {v.shift}</p>
            </div>
            <button
              type="button"
              onClick={() => toggleVolunteerAttendance(v.id)}
              className="w-full cursor-pointer rounded-[10px] border border-[#1D4ED8]/30 bg-white py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
            >
              {v.present ? "Mark Off Duty" : "Mark Present"}
            </button>
          </ManagementCard>
        ))}
      </div>

      <ManagementModal open={open} onClose={() => setOpen(false)} title="Assign Volunteer (Overlap Guard Enabled)">
        <form onSubmit={handleSave} className="space-y-3">
          <ManagementField label="Volunteer Name *">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <div className="grid grid-cols-2 gap-3">
            <ManagementField label="Duty">
              <select value={form.duty} onChange={(e) => setForm({ ...form, duty: e.target.value as VolunteerDutyCategory })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                {DUTIES.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </ManagementField>
            <ManagementField label="Location">
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
          </div>
          <ManagementField label="Shift Label">
            <input value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <button type="submit" className="w-full cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white">
            Save Volunteer Assignment
          </button>
        </form>
      </ManagementModal>
    </OrganizerShell>
  );
}
