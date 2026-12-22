"use client";

import { useCallback, useMemo } from "react";
import Link from "next/link";
import { RotateCcw, Sparkles } from "lucide-react";
import { isDevPreviewEnabled } from "@/lib/dev-preview";
import { useCommandStore } from "@/stores/command-store";
import { useParticipantStore } from "@/stores/participant-store";
import type { OrganizerRoleName } from "@/types/admin";
import { ORGANIZER_NAV_GROUPS, ORGANIZER_NAV_ITEMS } from "./organizer-nav";
import { ManagementPortalLayout } from "@/components/management/management-portal-layout";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

const ALL_ORG_ROLES: OrganizerRoleName[] = [
  "Faculty Coordinator",
  "President",
  "Vice President Internal",
  "Vice President External",
  "General Secretary",
  "Committee Head",
  "Committee Co-Head",
  "Committee Member",
];

export function OrganizerShell({
  pageTitle,
  breadcrumbs,
  children,
}: {
  pageTitle: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  children: React.ReactNode;
}) {
  const showDevControls = isDevPreviewEnabled();

  const organizerProfile = useCommandStore((s) => s.organizerProfile);
  const organizerSettings = useCommandStore((s) => s.organizerSettings);
  const eventConfig = useCommandStore((s) => s.eventConfig);
  const incidents = useCommandStore((s) => s.incidents);
  const tickets = useCommandStore((s) => s.tickets);
  const tasks = useCommandStore((s) => s.tasks);
  const updateOrganizerSettings = useCommandStore((s) => s.updateOrganizerSettings);
  const resetCommandDemo = useCommandStore((s) => s.resetCommandDemo);

  const openIncidents = useMemo(
    () => incidents.filter((i) => i.status === "Open" || i.status === "Escalated").length,
    [incidents]
  );
  const openTickets = useMemo(
    () => tickets.filter((t) => t.status !== "Closed" && t.status !== "Resolved").length,
    [tickets]
  );
  const pendingTasks = useMemo(
    () => tasks.filter((t) => t.status !== "Completed" && t.status !== "Cancelled").length,
    [tasks]
  );

  const navItems = useMemo(
    () =>
      ORGANIZER_NAV_ITEMS.map((item) => {
        if (item.href === "/organizer/incidents" && openIncidents > 0) {
          return { ...item, badge: openIncidents };
        }
        if (item.href === "/organizer/support" && openTickets > 0) {
          return { ...item, badge: openTickets };
        }
        if (item.href === "/organizer/tasks" && pendingTasks > 0) {
          return { ...item, badge: pendingTasks };
        }
        return item;
      }),
    [openIncidents, openTickets, pendingTasks]
  );

  const notifications = useMemo(
    () =>
      incidents.slice(0, 5).map((inc) => ({
        id: inc.id,
        title: `${inc.priority}: ${inc.title}`,
        subtitle: `${inc.location} · ${inc.status}`,
      })),
    [incidents]
  );

  const onSyncTrigger = useCallback(() => {
    void useCommandStore.persist.rehydrate();
    void useParticipantStore.persist.rehydrate();
  }, []);

  const initials = organizerProfile.fullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <ManagementPortalLayout
      portalLabel="Organizer Portal"
      portalSubtitle="E-Cell Operations Hub"
      portalHomeHref="/organizer"
      profileHref="/organizer/profile"
      navItems={navItems}
      navGroups={ORGANIZER_NAV_GROUPS}
      pageTitle={pageTitle}
      pageBadge={eventConfig.lifecycleStatus}
      breadcrumbs={breadcrumbs}
      userName={organizerProfile.fullName}
      userRole={organizerSettings.activeOrganizerRole}
      userAvatarUrl={organizerProfile.avatarDataUrl}
      userInitials={initials}
      searchPlaceholder="Search organizer modules…"
      notifications={notifications}
      notificationCount={openIncidents + openTickets}
      notificationsHref="/organizer/incidents"
      notificationsLabel="Operational Alerts"
      onSyncTrigger={onSyncTrigger}
      sidebarExtra={(collapsed, isMobile) =>
        showDevControls && (!collapsed || isMobile) ? (
          <div className="rounded-[10px] border border-[#FED7AA] bg-[#FFF7ED] p-2.5">
            <label
              htmlFor={isMobile ? "org-role-m" : "org-role-d"}
              className="flex items-center gap-1 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#C2410C] uppercase"
            >
              <Sparkles className="h-3 w-3" />
              Dev Committee Role
            </label>
            <select
              id={isMobile ? "org-role-m" : "org-role-d"}
              aria-label="Preview organizer RBAC role"
              value={organizerSettings.activeOrganizerRole}
              onChange={(e) =>
                updateOrganizerSettings({
                  activeOrganizerRole: e.target.value as OrganizerRoleName,
                })
              }
              className="mt-1 h-8 w-full rounded-lg border border-[#FED7AA] bg-white px-2 font-mono text-[10px] text-[#0F172A]"
            >
              {ALL_ORG_ROLES.map((r) => (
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
            <Link href="/admin" className="text-[#0F172A]">
              Sync: Admin Dashboard
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/organizer/settings" className="text-[#0F172A]">
              Organizer Settings
            </Link>
          </DropdownMenuItem>
          {showDevControls ? (
            <DropdownMenuItem onClick={resetCommandDemo} className="text-[#C2410C]">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Synced Demo Data
            </DropdownMenuItem>
          ) : null}
        </>
      }
    >
      {children}
    </ManagementPortalLayout>
  );
}
