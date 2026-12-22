"use client";

import { CheckSquare } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerTasksPage() {
  const { tasks, volunteers, volunteerPreferences, moveTaskStatus, toggleTaskChecklist } =
    useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const me =
    volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ??
    volunteers[0];
  const volTasks = tasks.filter((t) => t.assigneeType === "Volunteer");

  return (
    <VolunteerShell
      pageTitle="Volunteer Tasks"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Tasks" }]}
    >
      <VolIntro
        eyebrow="Synced Kanban Feed"
        title="Assigned Volunteer Tasks"
        description="Check off deliverables assigned by Organizers or Admin. Updates reflect immediately on the Organizer Kanban Board."
      />
      <VolBanner />

      <div className="space-y-4">
        {volTasks.length === 0 ? (
          <VolCard className="p-8 text-center text-xs text-[#94A3B8]">
            No volunteer tasks assigned currently.
          </VolCard>
        ) : (
          volTasks.map((t) => (
            <VolCard key={t.id} accent="blue" className="space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#60A5FA]">{t.id}</span>
                  <VolBadge label={t.priority} />
                  <VolBadge label={t.status} />
                </div>
                <span className="font-mono text-[10px] text-[#94A3B8]">Due: {t.deadline}</span>
              </div>
              <h3 className="font-heading text-sm font-semibold text-white">{t.title}</h3>
              <p className="text-xs text-[#CBD5E1]">{t.description}</p>
              <div className="space-y-1.5">
                {t.checklist.map((ck) => (
                  <label key={ck.id} className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#060A18]/75 p-2 text-xs">
                    <input
                      type="checkbox"
                      checked={ck.done}
                      onChange={() => toggleTaskChecklist(t.id, ck.id)}
                      className="accent-[#DC2626]"
                    />
                    <CheckSquare className="h-3.5 w-3.5 text-[#60A5FA]" />
                    <span className={ck.done ? "text-[#64748B] line-through" : "text-white"}>{ck.text}</span>
                  </label>
                ))}
              </div>
              {t.status !== "Completed" ? (
                <button
                  type="button"
                  onClick={() => {
                    moveTaskStatus(t.id, "Completed", me?.name ?? "Volunteer (Demo)");
                    showToast({ title: `${t.id} marked Completed (synced)` });
                  }}
                  className="cursor-pointer rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white"
                >
                  Mark Completed
                </button>
              ) : null}
            </VolCard>
          ))
        )}
      </div>
    </VolunteerShell>
  );
}
