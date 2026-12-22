"use client";

import { useCommandStore } from "@/stores/command-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { ManagementProfile } from "@/components/management/management-profile";
import { ManagementNotification } from "@/components/management/management-primitives";

export default function AdminProfilePage() {
  const { adminProfile, settings, activityLogs, updateAdminProfile, updateAdminSettings } =
    useCommandStore();

  return (
    <AdminShell
      pageTitle="Admin Profile"
      breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Profile" }]}
    >
      <ManagementProfile
        profile={adminProfile}
        roleBadge={settings.activePreviewRole}
        logs={activityLogs}
        onSave={updateAdminProfile}
        accountSettingsSlot={
          <div className="space-y-4">
            <h3 className="mgmt-heading text-sm">Admin Account Preferences</h3>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs">
              <span>
                <strong className="block text-[#0F172A]">Daily Summary Digest (Placeholder)</strong>
                <span className="text-[#64748B]">No emails are sent during the frontend stage.</span>
              </span>
              <input
                type="checkbox"
                checked={settings.emailDigestEnabled}
                onChange={(e) => updateAdminSettings({ emailDigestEnabled: e.target.checked })}
                className="h-4 w-4 accent-[#1D4ED8]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs">
              <span>
                <strong className="block text-[#0F172A]">Audit Log Export Events</strong>
                <span className="text-[#64748B]">Record CSV/Excel downloads in Activity Logs.</span>
              </span>
              <input
                type="checkbox"
                checked={settings.autoLogExports}
                onChange={(e) => updateAdminSettings({ autoLogExports: e.target.checked })}
                className="h-4 w-4 accent-[#1D4ED8]"
              />
            </label>
            <ManagementNotification
              tone="info"
              title="Security Notice"
              message="Real password management and RBAC enforcement require Supabase auth integration."
            />
          </div>
        }
      />
    </AdminShell>
  );
}
