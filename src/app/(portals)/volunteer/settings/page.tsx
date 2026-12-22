"use client";

import { useCommandStore } from "@/stores/command-store";
import type { VolunteerDutyCategory } from "@/types/admin";
import { VOLUNTEER_DEPT_PERMISSIONS } from "@/components/volunteer/volunteer-nav";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

const DEPTS = Object.keys(VOLUNTEER_DEPT_PERMISSIONS) as VolunteerDutyCategory[];

export default function VolunteerSettingsPage() {
  const { volunteerPreferences, updateVolunteerPreferences } = useCommandStore();

  return (
    <VolunteerShell
      pageTitle="Settings"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Settings" }]}
    >
      <VolIntro
        eyebrow="Field Preferences"
        title="Settings &amp; Department Permissions"
        description="Configure mobile ergonomics and inspect the department-based permission matrix (frontend demo only — non-production)."
      />
      <VolBanner />

      <VolCard className="space-y-3 p-5 text-xs">
        <h3 className="font-heading text-sm font-semibold text-white">App Preferences</h3>
        {[
          { key: "alertsEnabled" as const, label: "Critical Incident Banners" },
          { key: "compactMode" as const, label: "Compact Field Lists" },
          { key: "reducedMotion" as const, label: "Prefer Reduced Motion" },
        ].map((p) => (
          <label key={p.key} className="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-[#060A18]/80 p-3.5 text-[#F4F4F5]">
            <span>{p.label}</span>
            <input
              type="checkbox"
              checked={volunteerPreferences[p.key]}
              onChange={(e) => updateVolunteerPreferences({ [p.key]: e.target.checked })}
              className="h-4 w-4 accent-[#DC2626]"
            />
          </label>
        ))}
      </VolCard>

      <VolCard className="overflow-x-auto p-5">
        <h3 className="mb-3 font-heading text-sm font-semibold text-white">
          Department-Based Permission Matrix (Demo)
        </h3>
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-white/10 font-mono text-[10px] text-[#94A3B8] uppercase">
            <tr>
              <th className="py-2">Department</th>
              <th className="py-2 text-center">Check-In</th>
              <th className="py-2 text-center">Food</th>
              <th className="py-2 text-center">Transport</th>
              <th className="py-2 text-center">Inventory</th>
              <th className="py-2 text-center">Incidents</th>
              <th className="py-2 text-center">Kits</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {DEPTS.map((dept) => {
              const perm = VOLUNTEER_DEPT_PERMISSIONS[dept];
              return (
                <tr key={dept}>
                  <td className="py-2.5 font-medium text-white">{dept}</td>
                  {[
                    perm.canCheckIn,
                    perm.canRedeemFood,
                    perm.canManageTransport,
                    perm.canManageInventory,
                    perm.canReportIncident,
                    perm.canVerifyKits,
                  ].map((ok, i) => (
                    <td key={i} className="py-2.5 text-center font-mono text-[11px]">
                      <span className={ok ? "text-[#60A5FA]" : "text-[#475569]"}>
                        {ok ? "YES" : "—"}
                      </span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </VolCard>
    </VolunteerShell>
  );
}
