"use client";

import { useCommandStore } from "@/stores/command-store";
import type { AdminRoleName, PermissionAction } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";

const ROLES: AdminRoleName[] = [
  "Super Admin",
  "Admin",
  "Organizer",
  "Technical Head",
  "Finance Head",
  "Judge",
  "Mentor",
  "Volunteer",
  "Participant",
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

export default function AdminRolesPage() {
  const { rolePermissions, settings, toggleRolePermission } = useCommandStore();

  return (
    <AdminShell pageTitle="Roles & Permissions" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Roles" }]}>
      <AdminIntro
        eyebrow="Access Matrix"
        title="Roles & Permissions"
        description="Configurable 9-role × 7-action frontend permission matrix. Frontend flags do NOT provide real backend security — Supabase RLS enforces real RBAC later."
        actions={<AdminBadge label={`Active Preview: ${settings.activePreviewRole}`} />}
      />
      <AdminBanner message="Demonstration matrix only. Server-side Row Level Security (RLS) is required for real authorization." />

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[740px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr>
              <th className="py-2 pr-4">Role</th>
              {ACTIONS.map((a) => <th key={a} className="px-2 py-2 text-center">{a}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {ROLES.map((role) => (
              <tr key={role} className={role === settings.activePreviewRole ? "bg-[#1D4ED8]/[0.05]" : undefined}>
                <td className="py-3 pr-4 mgmt-heading font-semibold text-[#0F172A]">{role}</td>
                {ACTIONS.map((action) => {
                  const enabled = Boolean(rolePermissions[role]?.[action]);
                  return (
                    <td key={action} className="px-2 py-3 text-center">
                      <button
                        type="button"
                        aria-label={`${role} ${action}`}
                        onClick={() => toggleRolePermission(role, action)}
                        className={`h-6 w-12 cursor-pointer rounded-full border font-mono text-[9px] uppercase transition-colors ${
                          enabled
                            ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                            : "border-[#E2E8F0] bg-white text-[#64748B]"
                        }`}
                      >
                        {enabled ? "ON" : "OFF"}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>
    </AdminShell>
  );
}
