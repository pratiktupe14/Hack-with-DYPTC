"use client";

import { useCommandStore } from "@/stores/command-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import { ManagementProfile } from "@/components/management/management-profile";
import { ManagementNotification } from "@/components/management/management-primitives";

export default function OrganizerProfilePage() {
  const {
    organizerProfile,
    organizerSettings,
    activityLogs,
    updateOrganizerProfile,
    updateOrganizerSettings,
  } = useCommandStore();

  return (
    <OrganizerShell
      pageTitle="Organizer Profile"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Profile" }]}
    >
      <ManagementProfile
        profile={organizerProfile}
        roleBadge={organizerSettings.activeOrganizerRole}
        logs={activityLogs}
        onSave={updateOrganizerProfile}
        accountSettingsSlot={
          <div className="space-y-4">
            <h3 className="mgmt-heading text-sm">Organizer Alert Preferences</h3>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs">
              <span>
                <strong className="block text-[#0F172A]">Task Deadline Reminders</strong>
                <span className="text-[#64748B]">Highlight overdue committee deliverables.</span>
              </span>
              <input
                type="checkbox"
                checked={organizerSettings.taskReminders}
                onChange={(e) => updateOrganizerSettings({ taskReminders: e.target.checked })}
                className="h-4 w-4 accent-[#1D4ED8]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs">
              <span>
                <strong className="block text-[#0F172A]">Critical Incident Banners</strong>
                <span className="text-[#64748B]">Surface high/critical operational alerts on Dashboard.</span>
              </span>
              <input
                type="checkbox"
                checked={organizerSettings.incidentAlerts}
                onChange={(e) => updateOrganizerSettings({ incidentAlerts: e.target.checked })}
                className="h-4 w-4 accent-[#F97316]"
              />
            </label>
            <ManagementNotification
              tone="info"
              title="Frontend Demo Only"
              message="Real login credentials and SSO sync will connect after backend approval."
            />
          </div>
        }
      />
    </OrganizerShell>
  );
}
