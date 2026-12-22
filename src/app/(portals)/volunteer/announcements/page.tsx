"use client";

import { Bell } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerAnnouncementsPage() {
  const { announcements, volunteerPreferences, markVolunteerAnnouncementRead } =
    useCommandStore();

  const feed = announcements.filter(
    (a) => a.audience === "Volunteers" || a.audience === "All participants"
  );

  return (
    <VolunteerShell
      pageTitle="Briefings"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Briefings" }]}
    >
      <VolIntro
        eyebrow="Field Dispatches"
        title="Volunteer Briefings &amp; Announcements"
        description="Synced directly from Admin & Organizer announcement drafts/broadcasts."
      />
      <VolBanner />

      <div className="space-y-3">
        {feed.length === 0 ? (
          <VolCard className="flex flex-col items-center gap-2 p-8 text-xs text-[#94A3B8]">
            <Bell className="h-6 w-6" />No volunteer briefings yet.
          </VolCard>
        ) : (
          feed.map((a) => {
            const read = volunteerPreferences.readAnnouncementIds.includes(a.id);
            return (
              <VolCard key={a.id} accent={read ? "default" : "red"} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!read ? <span className="h-2 w-2 rounded-full bg-[#EF4444]" /> : null}
                    <h3 className="font-heading text-sm font-semibold text-white">{a.title}</h3>
                    <VolBadge label={a.priority} />
                  </div>
                  <p className="text-xs text-[#CBD5E1]">{a.body}</p>
                  <p className="font-mono text-[10px] text-[#94A3B8]">{a.createdAt}</p>
                </div>
                {!read ? (
                  <button
                    type="button"
                    onClick={() => markVolunteerAnnouncementRead(a.id)}
                    className="shrink-0 cursor-pointer rounded-xl bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Mark Read
                  </button>
                ) : (
                  <span className="font-mono text-[10px] text-[#94A3B8]">Read</span>
                )}
              </VolCard>
            );
          })
        )}
      </div>
    </VolunteerShell>
  );
}
