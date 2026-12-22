"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import { isDevPreviewEnabled } from "@/lib/dev-preview";
import { COMMAND_STORAGE_KEY, useCommandStore } from "@/stores/command-store";
import { useParticipantStore } from "@/stores/participant-store";
import { VOLUNTEER_NAV_GROUPS, VOLUNTEER_NAV_ITEMS } from "./volunteer-nav";
import { VolBadge } from "./volunteer-primitives";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { MotionSettings } from "@/components/motion/motion-settings";
import { cn } from "@/lib/utils";

const MOBILE_TABS = [
  { label: "Home", href: "/volunteer", icon: LayoutDashboard },
  { label: "Scan QR", href: "/volunteer/scanner", icon: QrCode },
  { label: "Verify", href: "/volunteer/verify", icon: ShieldCheck },
  { label: "Food", href: "/volunteer/food", icon: Utensils },
  { label: "Incidents", href: "/volunteer/incidents", icon: AlertTriangle },
];

export function VolunteerShell({
  pageTitle,
  breadcrumbs,
  children,
}: {
  pageTitle: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showDevControls = isDevPreviewEnabled();

  const [mounted, setMounted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  const volunteers = useCommandStore((s) => s.volunteers);
  const announcements = useCommandStore((s) => s.announcements);
  const incidents = useCommandStore((s) => s.incidents);
  const volunteerPreferences = useCommandStore((s) => s.volunteerPreferences);
  const updateVolunteerPreferences = useCommandStore((s) => s.updateVolunteerPreferences);
  const resetCommandDemo = useCommandStore((s) => s.resetCommandDemo);

  const activeVolunteer = useMemo(
    () =>
      volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ??
      volunteers[0],
    [volunteers, volunteerPreferences.activeVolunteerId]
  );

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));

    const onStorage = (e: StorageEvent) => {
      if (e.key === COMMAND_STORAGE_KEY) void useCommandStore.persist.rehydrate();
      if (e.key === "hwd-2027-participant-demo-v1") {
        void useParticipantStore.persist.rehydrate();
      }
    };
    window.addEventListener("storage", onStorage);

    let bc: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      try {
        bc = new BroadcastChannel("hwd-2027-sync");
        bc.onmessage = () => {
          void useCommandStore.persist.rehydrate();
          void useParticipantStore.persist.rehydrate();
        };
      } catch {
        bc = null;
      }
    }

    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener("storage", onStorage);
      bc?.close();
    };
  }, []);

  const unreadBriefings = useMemo(
    () =>
      announcements.filter(
        (a) =>
          (a.audience === "Volunteers" || a.audience === "All participants") &&
          !volunteerPreferences.readAnnouncementIds.includes(a.id)
      ).length,
    [announcements, volunteerPreferences.readAnnouncementIds]
  );

  const openIncidents = useMemo(
    () => incidents.filter((i) => i.status === "Open" || i.status === "Escalated").length,
    [incidents]
  );

  const sidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4">
        <Link
          href="/volunteer"
          onClick={() => isMobile && setMobileOpen(false)}
          className="flex min-w-0 items-center gap-2.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DC2626]/60 bg-gradient-to-br from-[#DC2626]/30 to-[#2563EB]/30 text-white">
            <QrCode className="h-4 w-4" aria-hidden="true" />
          </span>
          {!collapsed || isMobile ? (
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-bold tracking-wider text-[#F4F4F5] uppercase">
                {EVENT_CONFIG.shortName}
              </p>
              <p className="truncate font-mono text-[9.5px] text-[#60A5FA]">
                Spider-Man Crew
              </p>
            </div>
          ) : null}
        </Link>
        {isMobile ? (
          <button
            type="button"
            aria-label="Close volunteer menu"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((c) => !c)}
            className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-white/15 text-[#94A3B8] hover:text-white lg:inline-flex"
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>

      <nav aria-label="Volunteer navigation" className="flex-1 space-y-4 overflow-y-auto px-2.5 py-4">
        {VOLUNTEER_NAV_GROUPS.map((group) => {
          const items = VOLUNTEER_NAV_ITEMS.filter((i) => i.group === group);
          return (
            <div key={group} className="space-y-0.5">
              {!collapsed || isMobile ? (
                <p className="px-2.5 pb-1 font-mono text-[9px] font-medium tracking-[0.18em] text-[#94A3B8] uppercase">
                  {group}
                </p>
              ) : null}
              {items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/volunteer"
                    ? pathname === "/volunteer"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={collapsed && !isMobile ? item.label : undefined}
                    onClick={() => isMobile && setMobileOpen(false)}
                    className={cn(
                      "flex min-h-9.5 items-center gap-2.5 rounded-lg px-2.5 font-heading text-xs font-medium transition-colors",
                      collapsed && !isMobile ? "justify-center px-0" : "",
                      active
                        ? "bg-gradient-to-r from-[#DC2626]/22 to-[#2563EB]/18 text-white shadow-[inset_2px_0_0_#EF4444]"
                        : "text-[#CBD5E1]/80 hover:bg-white/[0.06] hover:text-white"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-[#FCA5A5]" : "text-[#60A5FA]"
                      )}
                    />
                    {!collapsed || isMobile ? <span className="truncate">{item.label}</span> : null}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="shrink-0 space-y-2 border-t border-white/10 p-3">
        {showDevControls && (!collapsed || isMobile) ? (
          <div className="rounded-lg border border-[#DC2626]/40 bg-[#DC2626]/10 p-2.5">
            <label
              htmlFor={isMobile ? "vol-switch-m" : "vol-switch-d"}
              className="flex items-center gap-1 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#FCA5A5] uppercase"
            >
              <Sparkles className="h-3 w-3" />
              Dev Crew Slot
            </label>
            <select
              id={isMobile ? "vol-switch-m" : "vol-switch-d"}
              aria-label="Switch demo volunteer slot"
              value={activeVolunteer?.id ?? ""}
              onChange={(e) => updateVolunteerPreferences({ activeVolunteerId: e.target.value })}
              className="mt-1 w-full rounded border border-white/15 bg-[#060A18] px-2 py-1 font-mono text-[10px] text-[#F4F4F5]"
            >
              {volunteers.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.id} ({v.duty})
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className={cn(
            "flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs text-[#CBD5E1] hover:border-[#DC2626]/55 hover:bg-[#DC2626]/18 hover:text-white",
            collapsed && !isMobile ? "justify-center px-0" : ""
          )}
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          {!collapsed || isMobile ? <span>Logout (Demo)</span> : null}
        </button>
      </div>
    </div>
  );

  if (!mounted) {
    return (
      <div className="flex min-h-screen bg-[#060A18] text-[#F4F4F5]">
        <div className="hidden w-64 shrink-0 border-r border-white/10 bg-[#080E22] lg:block" />
        <div className="flex-1 p-5">
          <div className="h-8 w-56 animate-pulse rounded bg-[#0B1228]" />
        </div>
      </div>
    );
  }

  if (loggedOut) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#060A18] p-6 text-center text-[#F4F4F5]">
        <div className="max-w-md space-y-4 rounded-2xl border border-[#DC2626]/45 bg-[#0B1228] p-8">
          <QrCode className="mx-auto h-10 w-10 text-[#60A5FA]" />
          <h1 className="font-display text-2xl font-bold">Volunteer Demo Ended</h1>
          <p className="text-sm text-[#CBD5E1]">Local session closed. No authentication token existed.</p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setLoggedOut(false)}
              className="cursor-pointer rounded-lg bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white"
            >
              Re-enter Field Ops
            </button>
            <Link href="/" className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#F4F4F5]">
              Public Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen bg-[#060A18] text-[#F4F4F5]">
      {/* Subtle Spider-Man red & electric-blue web-line atmosphere (no cubes/rings) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-65"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 10% 0%, rgba(220,38,38,0.16) 0%, transparent 62%), radial-gradient(ellipse 60% 45% at 92% 100%, rgba(37,99,235,0.2) 0%, transparent 62%), linear-gradient(135deg, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(45deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "auto, auto, 48px 48px, 48px 48px",
        }}
      />

      <aside
        className={cn(
          "sticky top-0 z-30 hidden h-screen shrink-0 border-r border-white/10 bg-[#080E22]/95 backdrop-blur-md transition-[width] duration-200 lg:block print:hidden",
          collapsed ? "w-[70px]" : "w-64"
        )}
      >
        {sidebarContent(false)}
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#060A18]/85 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.2 }}
              className="absolute top-0 left-0 h-full w-full max-w-[280px] border-r border-white/15 bg-[#080E22]"
            >
              {sidebarContent(true)}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#080E22]/95 px-4 backdrop-blur-md sm:px-6 print:hidden">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              aria-label="Open volunteer menu"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#0B1228] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate font-heading text-sm font-semibold text-[#F4F4F5] sm:text-base">
                  {pageTitle}
                </h1>
                <span className="hidden shrink-0 sm:inline-flex">
                  <VolBadge label={volunteerPreferences.shiftCheckedIn ? "On Shift" : "Off Shift"} />
                </span>
              </div>
              {breadcrumbs && breadcrumbs.length > 0 ? (
                <nav aria-label="Breadcrumb" className="hidden items-center gap-1 font-mono text-[10px] text-[#94A3B8] sm:flex">
                  {breadcrumbs.map((b, i) => (
                    <span key={b.label} className="inline-flex items-center gap-1">
                      {i > 0 ? <span>/</span> : null}
                      {b.href ? (
                        <Link href={b.href} className="hover:text-[#60A5FA]">{b.label}</Link>
                      ) : (
                        <span className="text-[#CBD5E1]">{b.label}</span>
                      )}
                    </span>
                  ))}
                </nav>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/volunteer/announcements"
              aria-label="Volunteer briefings"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#0B1228] hover:border-[#2563EB]/60"
            >
              <Bell className="h-4 w-4 text-[#60A5FA]" />
              {unreadBriefings + openIncidents > 0 ? (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DC2626] px-1 font-mono text-[9px] font-bold text-white">
                  {unreadBriefings + openIncidents}
                </span>
              ) : null}
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/12 bg-[#0B1228] p-1 sm:pr-2.5 sm:pl-1.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#DC2626] to-[#2563EB] font-mono text-[10px] font-bold text-white">
                    SM
                  </span>
                  <span className="hidden text-left leading-tight sm:block">
                    <span className="block max-w-[110px] truncate text-xs font-semibold text-white">
                      {activeVolunteer?.id ?? "DEMO-VOL-01"}
                    </span>
                    <span className="block font-mono text-[9px] text-[#60A5FA] uppercase">
                      {activeVolunteer?.duty ?? "Crew"}
                    </span>
                  </span>
                  <ChevronDown className="hidden h-3.5 w-3.5 text-[#94A3B8] sm:block" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 border-[#2563EB]/35 bg-[#080E22]">
                <DropdownMenuLabel className="font-mono text-[10px] text-[#FCA5A5]">
                  DEMO VOLUNTEER · NO AUTH
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/volunteer/profile">My Profile</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/volunteer/id-card">Digital ID Card</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/organizer">Sync: Organizer Portal</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/admin">Sync: Admin Portal</Link></DropdownMenuItem>
                {showDevControls ? (
                  <DropdownMenuItem onClick={resetCommandDemo} className="text-[#FCA5A5]">
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Demo Data
                  </DropdownMenuItem>
                ) : null}
                <DropdownMenuSeparator />
                <div className="px-2 py-1.5">
                  <MotionSettings className="w-full justify-center" />
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/" className="text-[#60A5FA]">
                    <ExternalLink className="h-3.5 w-3.5" />Public Website
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLogoutOpen(true)} className="text-red-300">
                  <LogOut className="h-3.5 w-3.5" />Logout (Demo)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="min-w-0 flex-1 p-4 pb-24 sm:p-6 lg:pb-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0.01, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[1320px] space-y-5"
          >
            {children}
          </motion.div>
        </main>

        {/* Mobile-first sticky bottom action bar */}
        <nav
          aria-label="Mobile quick actions"
          className="fixed right-0 bottom-0 left-0 z-30 flex items-center justify-around border-t border-white/12 bg-[#080E22]/96 px-1 py-2 backdrop-blur-md lg:hidden print:hidden"
        >
          {MOBILE_TABS.map((t) => {
            const Icon = t.icon;
            const active =
              t.href === "/volunteer"
                ? pathname === "/volunteer"
                : pathname === t.href;
            return (
              <Link
                key={t.href}
                href={t.href}
                className={cn(
                  "flex min-w-[56px] flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[10px] font-medium",
                  active ? "text-[#FCA5A5]" : "text-[#94A3B8]"
                )}
              >
                <Icon className={cn("h-4.5 w-4.5", active ? "text-[#EF4444]" : "text-[#60A5FA]")} />
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <ConfirmationDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="End Volunteer Demo Session?"
        description="Local frontend preview only — no server token exists."
        confirmLabel="Logout (Demo)"
        destructive
        onConfirm={() => {
          setLogoutOpen(false);
          setLoggedOut(true);
        }}
      />
    </div>
  );
}
