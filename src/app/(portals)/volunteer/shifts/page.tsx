"use client";

import { useState } from "react";
import { Calendar, Save } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";
import { Textarea } from "@/components/ui/textarea";

export default function VolunteerShiftsPage() {
  const { volunteers, volunteerPreferences, toggleVolunteerShiftCheckIn, updateVolunteerPreferences } =
    useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [notes, setNotes] = useState(volunteerPreferences.handoffNotes);

  const me =
    volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ??
    volunteers[0];

  return (
    <VolunteerShell
      pageTitle="Shift Schedule"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Shift Schedule" }]}
    >
      <VolIntro
        eyebrow={EVENT_CONFIG.grandFinaleDateLabel}
        title="Shift Schedule &amp; Handoff"
        description="Exact shift clock timings remain TBA until approved by E-Cell DYPTC. Check in/out syncs directly with Admin & Organizer attendance."
      />
      <VolBanner />

      <VolCard accent="blue" className="space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#60A5FA]" />
            <h3 className="font-heading text-sm font-semibold text-white">{me?.shift}</h3>
          </div>
          <VolBadge label={volunteerPreferences.shiftCheckedIn ? "On Shift" : "Off Shift"} />
        </div>
        <p className="text-xs text-[#CBD5E1]">
          Location: {me?.location} · Checked in at: {volunteerPreferences.shiftCheckedInAt ?? "Not checked in"}
        </p>
        <button
          type="button"
          onClick={() => {
            toggleVolunteerShiftCheckIn();
            showToast({ title: "Shift attendance synced with Admin & Organizer" });
          }}
          className="cursor-pointer rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C]"
        >
          {volunteerPreferences.shiftCheckedIn ? "Check Out of Shift" : "Check In to Shift"}
        </button>
      </VolCard>

      <VolCard className="space-y-3 p-5">
        <h3 className="font-heading text-sm font-semibold text-white">Shift Handoff Notes</h3>
        <Textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
        <button
          type="button"
          onClick={() => {
            updateVolunteerPreferences({ handoffNotes: notes });
            showToast({ title: "Handoff notes saved locally" });
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white"
        >
          <Save className="h-3.5 w-3.5" />Save Notes
        </button>
      </VolCard>
    </VolunteerShell>
  );
}
