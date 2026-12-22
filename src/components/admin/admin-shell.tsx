"use client";

import { useCallback, useMemo } from "react";
import Link from "next/link";
import { RotateCcw, Sparkles } from "lucide-react";
import { isDevPreviewEnabled } from "@/lib/dev-preview";
import { useCommandStore } from "@/stores/command-store";
import { useParticipantStore } from "@/stores/participant-store";
import type { AdminRoleName } from "@/types/admin";
import { ADMIN_NAV_GROUPS, ADMIN_NAV_ITEMS } from "./admin-nav";
import { ManagementPortalLayout } from "@/components/management/management-portal-layout";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

const ALL_ROLES: AdminRoleName[] = [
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

export function AdminShell({
  pageTitle,
  breadcrumbs,
  children,
}: {
  pageTitle: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  children: React.ReactNode;
}) {
  const showDevControls = isDevPreviewEnabled();

  const eventConfig = useCommandStore((s) => s.eventConfig);
  const settings = useCommandStore((s) => s.settings);
  const adminProfile = useCommandStore((s) => s.adminProfile);
  const tickets = useCommandStore((s) => s.tickets);
  const expenseRequests = useCommandStore((s) => s.expenseRequests);
  const activityLogs = useCommandStore((s) => s.activityLogs);
  const setActivePreviewRole = useCommandStore((s) => s.setActivePreviewRole);
  const resetCommandDemo = useCommandStore((s) => s.resetCommandDemo);

  const openTicketsCount = useMemo(
    () => tickets.filter((t) => t.status !== "Closed" && t.status !== "Resolved").length,
    [tickets]
  );

  const pendingExpenses = useMemo(
    () =>
      expenseRequests.filter((e) => e.status === "Submitted" || e.status === "Under Review")
        .length,
    [expenseRequests]
  );

  const navItemsWithBadges = useMemo(
    () =>
      ADMIN_NAV_ITEMS.map((item) => {
        if (item.href === "/admin/support" && openTicketsCount > 0) {
          return { ...item, badge: openTicketsCount };
        }
        if (item.href === "/admin/finance" && pendingExpenses > 0) {
          return { ...item, badge: pendingExpenses };
        }
        return item;
      }),
    [openTicketsCount, pendingExpenses]
  );

  const notifications = useMemo(
    () =>
      activityLogs.slice(0, 6).map((l) => ({
        id: l.id,
        title: `${l.module}: ${l.action}`,
        subtitle: `${l.recordId} · ${l.timestamp}`,
      })),
    [activityLogs]
  );

  const onSyncTrigger = useCallback(() => {
    void useCommandStore.persist.rehydrate();
    void useParticipantStore.persist.rehydrate();
  }, []);

  const initials = (adminProfile.fullName || settings.adminName)
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <ManagementPortalLayout
      portalLabel="Admin Portal"
      portalSubtitle="Event Admin Console"
      portalHomeHref="/admin"
      profileHref="/admin/profile"
      navItems={navItemsWithBadges}
      navGroups={ADMIN_NAV_GROUPS}
      pageTitle={pageTitle}
      pageBadge={eventConfig.lifecycleStatus}
      breadcrumbs={breadcrumbs}
      userName={adminProfile.fullName || settings.adminName}
      userRole={settings.activePreviewRole}
      userAvatarUrl={adminProfile.avatarDataUrl}
      userInitials={initials}
      searchPlaceholder="Search admin modules…"
      notifications={notifications}
      notificationCount={openTicketsCount + pendingExpenses}
      notificationsHref="/admin/activity-logs"
      notificationsLabel="Admin Alerts & Activity"
      onSyncTrigger={onSyncTrigger}
      sidebarExtra={(collapsed, isMobile) =>
        showDevControls && (!collapsed || isMobile) ? (
          <div className="rounded-[10px] border border-[#FED7AA] bg-[#FFF7ED] p-2.5">
            <label
              htmlFor={isMobile ? "adm-role-m" : "adm-role-d"}
              className="flex items-center gap-1 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#C2410C] uppercase"
            >
              <Sparkles className="h-3 w-3" />
              Dev Role Preview
            </label>
            <select
              id={isMobile ? "adm-role-m" : "adm-role-d"}
              aria-label="Preview admin permission role"
              value={settings.activePreviewRole}
              onChange={(e) => setActivePreviewRole(e.target.value as AdminRoleName)}
              className="mt-1 h-8 w-full rounded-lg border border-[#FED7AA] bg-white px-2 font-mono text-[10px] text-[#0F172A]"
            >
              {ALL_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        ) : null
      }
      menuExtra={
        <>
          <DropdownMenuItem asChild>
            <Link href="/organizer" className="text-[#0F172A]">
              Open Organizer Portal
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/judge" className="text-[#0F172A]">
              Open Judge Portal (Dark)
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard" className="text-[#0F172A]">
              Open Participant Portal (Dark)
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/admin/settings" className="text-[#0F172A]">
              Admin Settings
            </Link>
          </DropdownMenuItem>
          {showDevControls ? (
            <DropdownMenuItem onClick={resetCommandDemo} className="text-[#C2410C]">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo Store
            </DropdownMenuItem>
          ) : null}
        </>
      }
    >
      {children}
    </ManagementPortalLayout>
  );
}
