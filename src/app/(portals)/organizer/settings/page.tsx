"use client";

import { useCommandStore } from "@/stores/command-store";
import type { OrganizerRoleName, PermissionAction } from "@/types/admin";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementNotification,
} from "@/components/management/management-primitives";

const ROLES: OrganizerRoleName[] = [
  "Faculty Coordinator",
  "President",
  "Vice President Internal",
  "Vice President External",
  "General Secretary",
  "Committee Head",
  "Committee Co-Head",
  "Committee Member",
];

const ACTIONS: PermissionAction[] = [
  "view",
  "create",
  "edit",
  "delete",
  "approve",
  "publish",
  "export",
];

export default function OrganizerSettingsPage() {
  const {
    organizerSettings,
    organizerPermissions,
    committees,
    updateOrganizerSettings,
    toggleOrganizerPermission,
  } = useCommandStore();

  return (
    <OrganizerShell
      pageTitle="Organizer Settings"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Settings" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Preferences &amp; RBAC Preview
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">Settings &amp; Committee Permissions</h2>
      </div>
      <ManagementNotification
        tone="warning"
        title="Frontend Demo RBAC"
        message="Permission toggles demonstrate departmental governance UI only and do not provide production security."
      />

      <ManagementCard className="space-y-4 p-5">
        <h3 className="mgmt-heading text-sm">Workspace Preferences</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1 text-xs">
            <span className="font-semibold text-[#0F172A]">Default Committee</span>
            <select
              value={organizerSettings.defaultCommittee}
              onChange={(e) => updateOrganizerSettings({ defaultCommittee: e.target.value })}
              className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs"
            >
              {committees.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-xs">
            <span className="font-semibold text-[#0F172A]">Active Demo Role</span>
            <select
              value={organizerSettings.activeOrganizerRole}
              onChange={(e) => updateOrganizerSettings({ activeOrganizerRole: e.target.value as OrganizerRoleName })}
              className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs"
            >
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { key: "emailAlerts" as const, label: "Email Alerts (Placeholder)" },
            { key: "taskReminders" as const, label: "Task Deadline Reminders" },
            { key: "incidentAlerts" as const, label: "Critical Incident Alerts" },
            { key: "compactTables" as const, label: "Compact Table Density" },
            { key: "reducedMotion" as const, label: "Prefer Reduced Motion" },
          ].map((p) => (
            <label key={p.key} className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs font-medium text-[#0F172A]">
              <span>{p.label}</span>
              <input
                type="checkbox"
                checked={organizerSettings[p.key]}
                onChange={(e) => updateOrganizerSettings({ [p.key]: e.target.checked })}
                className="h-4 w-4 accent-[#1D4ED8]"
              />
            </label>
          ))}
        </div>
      </ManagementCard>

      <ManagementCard className="overflow-x-auto p-5">
        <h3 className="mgmt-heading mb-3 text-sm">8-Role Committee Permission Matrix</h3>
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10px] font-semibold text-[#475569] uppercase">
            <tr>
              <th className="px-3 py-2.5">Role</th>
              {ACTIONS.map((a) => <th key={a} className="px-3 py-2.5 text-center">{a}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {ROLES.map((role) => (
              <tr key={role} className="hover:bg-[#F8FAFC]">
                <td className="px-3 py-2.5 font-semibold text-[#0F172A]">{role}</td>
                {ACTIONS.map((action) => (
                  <td key={action} className="px-3 py-2.5 text-center">
                    <input
                      type="checkbox"
                      aria-label={`${role} ${action}`}
                      checked={Boolean(organizerPermissions[role]?.[action])}
                      onChange={() => toggleOrganizerPermission(role, action)}
                      className="h-4 w-4 cursor-pointer accent-[#1D4ED8]"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ManagementCard>
    </OrganizerShell>
  );
}
