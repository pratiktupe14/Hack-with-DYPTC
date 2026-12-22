"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import { SCENARIO_META } from "@/data/participant-scenarios";
import { isDevPreviewEnabled } from "@/lib/dev-preview";
import { useParticipantStore } from "@/stores/participant-store";
import type { DemoScenarioId } from "@/types/participant";
import {
  PARTICIPANT_NAV_GROUPS,
  PARTICIPANT_NAV_ITEMS,
} from "./participant-nav";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { Button } from "@/components/ui/button";
import { StagePill } from "./participant-primitives";
import { MotionSettings } from "@/components/motion/motion-settings";
import { cn } from "@/lib/utils";

export interface ParticipantShellProps {
  pageTitle: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  /** Optional subtle theme override (e.g., dual Thanos/Doom atmosphere on /dashboard/finale) */
  accentMode?: "jarvis" | "finale";
  children: React.ReactNode;
}

export function ParticipantShell({
  pageTitle,
  breadcrumbs,
  accentMode = "jarvis",
  children,
}: ParticipantShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const showDevControls = isDevPreviewEnabled();

  const [mounted, setMounted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [logoutOpen, setLogoutOpen] = useState(false);

  const profile = useParticipantStore((s) => s.profile);
  const team = useParticipantStore((s) => s.team);
  const eventState = useParticipantStore((s) => s.eventState);
  const activeScenario = useParticipantStore((s) => s.activeScenario);
  const announcements = useParticipantStore((s) => s.announcements);
  const loggedOutPreview = useParticipantStore((s) => s.loggedOutPreview);
  const applyScenario = useParticipantStore((s) => s.applyScenario);
  const resetDemoData = useParticipantStore((s) => s.resetDemoData);
  const markAllAnnouncementsRead = useParticipantStore((s) => s.markAllAnnouncementsRead);
  const setLoggedOutPreview = useParticipantStore((s) => s.setLoggedOutPreview);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    const onStorage = (e: StorageEvent) => {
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

  useEffect(() => {
    if (!mobileOpen && !searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, searchOpen]);

  const unreadCount = useMemo(
    () => announcements.filter((a) => !a.read).length,
    [announcements]
  );

  const filteredNav = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PARTICIPANT_NAV_ITEMS;
    return PARTICIPANT_NAV_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    );
  }, [searchQuery]);

  const initials = (profile.fullName || "DP")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const teamRole = team ? (team.isLeader ? "Team Leader" : "Team Member") : "Solo Participant";
  const accentHex = accentMode === "finale" ? "#FF8C32" : "#00D4FF";

  const sidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4">
        <Link
          href="/dashboard"
          className="flex min-w-0 items-center gap-2.5"
          onClick={() => isMobile && setMobileOpen(false)}
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00D4FF]/45 bg-[#00D4FF]/12 text-[#00D4FF]"
            style={
              accentMode === "finale"
                ? { borderColor: "rgba(255,140,50,0.5)", backgroundColor: "rgba(255,140,50,0.12)", color: "#FF8C32" }
                : undefined
            }
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
          </span>
          {!collapsed || isMobile ? (
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-bold tracking-wider text-[#F4F4F5] uppercase">
                {EVENT_CONFIG.shortName}
              </p>
              <p className="truncate font-mono text-[10px] text-[#00D4FF]/85">
                Participant HUD
              </p>
            </div>
          ) : null}
        </Link>
        {isMobile ? (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/15 text-[#F4F4F5] hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((c) => !c)}
            className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-white/10 text-[#A5AECB] transition-colors hover:bg-white/10 hover:text-[#F4F4F5] lg:inline-flex"
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>

      {/* Participant summary badge */}
      {!collapsed || isMobile ? (
        <div className="border-b border-white/10 p-3.5">
          <div className="flex items-center gap-3 rounded-lg border border-[#00D4FF]/20 bg-[#10152B]/90 p-2.5">
            {profile.avatarDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarDataUrl}
                alt={profile.fullName}
                className="h-9 w-9 shrink-0 rounded-lg object-cover ring-1 ring-[#00D4FF]/40"
              />
            ) : (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#00D4FF]/80 font-mono text-xs font-bold text-[#050610]">
                {initials}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-heading text-xs font-semibold text-[#F4F4F5]">
                {profile.fullName}
              </p>
              <p className="truncate font-mono text-[10px] text-[#FFC96C]">
                {team ? team.id : "NO TEAM YET"}
              </p>
              <p className="truncate font-mono text-[9px] text-[#A5AECB] uppercase">
                {teamRole}
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* Navigation */}
      <nav aria-label="Participant dashboard navigation" className="flex-1 space-y-4 overflow-y-auto px-2.5 py-4">
        {PARTICIPANT_NAV_GROUPS.map((group) => {
          const items = PARTICIPANT_NAV_ITEMS.filter((item) => item.group === group);
          return (
            <div key={group} className="space-y-1">
              {!collapsed || isMobile ? (
                <p className="px-2.5 pb-1 font-mono text-[9px] font-medium tracking-[0.2em] text-[#A5AECB]/75 uppercase">
                  {group}
                </p>
              ) : null}
              {items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={collapsed && !isMobile ? item.label : undefined}
                    onClick={() => isMobile && setMobileOpen(false)}
                    className={cn(
                      "relative flex min-h-9 items-center gap-2.5 rounded-lg px-2.5 font-heading text-xs font-medium tracking-wide transition-all",
                      collapsed && !isMobile ? "justify-center px-0" : "",
                      active
                        ? "bg-[#00D4FF]/12 text-[#F4F4F5]"
                        : "text-[#A5AECB] hover:bg-white/[0.06] hover:text-[#F4F4F5]"
                    )}
                    style={
                      active
                        ? { boxShadow: `inset 2px 0 0 ${accentHex}` }
                        : undefined
                    }
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-[#00D4FF]" : "text-[#A5AECB]"
                      )}
                      aria-hidden="true"
                    />
                    {!collapsed || isMobile ? (
                      <span className="truncate">{item.label}</span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Sidebar footer: dev-only scenario switcher + logout */}
      <div className="shrink-0 space-y-2 border-t border-white/10 p-3">
        {showDevControls && (!collapsed || isMobile) ? (
          <div className="rounded-lg border border-[#FFC96C]/30 bg-[#FFC96C]/[0.06] p-2.5">
            <label
              htmlFor={isMobile ? "scenario-mob" : "scenario-desk"}
              className="flex items-center gap-1 font-mono text-[9px] font-semibold tracking-[0.16em] text-[#FFC96C] uppercase"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Dev Scenario Preview
            </label>
            <select
              id={isMobile ? "scenario-mob" : "scenario-desk"}
              aria-label="Switch demo participant scenario"
              value={activeScenario}
              onChange={(e) => applyScenario(e.target.value as DemoScenarioId)}
              className="mt-1.5 w-full rounded-md border border-white/15 bg-[#050610] px-2 py-1.5 font-mono text-[10px] text-[#F4F4F5] focus:border-[#00D4FF] focus:outline-none"
            >
              {SCENARIO_META.map((sc) => (
                <option key={sc.id} value={sc.id}>
                  {sc.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className={cn(
            "flex min-h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 font-heading text-xs font-medium text-[#A5AECB] transition-colors hover:border-[#B91C1C]/50 hover:bg-[#B91C1C]/15 hover:text-red-200",
            collapsed && !isMobile ? "justify-center px-0" : ""
          )}
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          {!collapsed || isMobile ? <span>Logout (Demo)</span> : null}
        </button>
      </div>
    </div>
  );

  // Hydration-safe initial frame
  if (!mounted) {
    return (
      <div className="flex min-h-screen bg-[#050610] text-[#F4F4F5]">
        <div className="hidden w-64 shrink-0 border-r border-white/10 bg-[#080A20] lg:block" />
        <div className="flex flex-1 flex-col">
          <div className="h-16 border-b border-white/10 bg-[#080A20]/90" />
          <div className="space-y-4 p-6">
            <div className="h-8 w-64 animate-pulse rounded-lg bg-[#10152B]" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="h-28 animate-pulse rounded-xl bg-[#10152B]" />
              <div className="h-28 animate-pulse rounded-xl bg-[#10152B]" />
              <div className="h-28 animate-pulse rounded-xl bg-[#10152B]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loggedOutPreview) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050610] p-6 text-center text-[#F4F4F5]">
        <div className="max-w-md space-y-4 rounded-2xl border border-[#00D4FF]/30 bg-[#10152B] p-8">
          <Shield className="mx-auto h-10 w-10 text-[#00D4FF]" aria-hidden="true" />
          <h1 className="font-display text-2xl font-bold">Demo Session Ended</h1>
          <p className="text-sm text-[#A5AECB]">
            This was a local frontend simulation only — no real authentication token existed. Re-enter anytime to continue testing Phase 06.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button onClick={() => setLoggedOutPreview(false)}>
              Resume Demo Dashboard
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        ["--portal-accent" as string]: accentHex,
        ["--portal-accent-secondary" as string]: "#FFC96C",
      }}
      className="relative flex min-h-screen bg-[#050610] text-[#F4F4F5]"
    >
      {/* Restrained JARVIS ambient lighting wash (no cubes/rings) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-50"
        style={{
          background:
            accentMode === "finale"
              ? "radial-gradient(ellipse 46% 36% at 15% 8%, rgba(120,81,215,0.18), transparent 65%), radial-gradient(ellipse 42% 36% at 88% 12%, rgba(255,140,50,0.16), transparent 65%)"
              : "radial-gradient(ellipse 44% 34% at 85% 0%, rgba(0,212,255,0.10), transparent 65%), radial-gradient(ellipse 42% 34% at 15% 95%, rgba(37,99,235,0.10), transparent 65%)",
        }}
      />

      {/* Desktop fixed-height sticky sidebar */}
      <aside
        className={cn(
          "sticky top-0 z-30 hidden h-screen shrink-0 border-r border-white/10 bg-[#080A20]/96 transition-[width] duration-200 lg:block",
          collapsed ? "w-[72px]" : "w-64"
        )}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Participant dashboard navigation menu"
            className="fixed inset-0 z-50 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#050610]/80 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-0 h-full w-full max-w-xs border-r border-white/10 bg-[#080A20] shadow-2xl"
            >
              {sidebarContent(true)}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Main Column */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#080A20]/90 px-4 backdrop-blur-md sm:px-6 print:hidden">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Open participant menu"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#10152B] text-[#F4F4F5] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate font-heading text-sm font-semibold text-[#F4F4F5] sm:text-base">
                  {pageTitle}
                </h1>
                <StagePill status={eventState} className="hidden md:inline-flex" />
              </div>
              {breadcrumbs && breadcrumbs.length > 0 ? (
                <nav aria-label="Breadcrumb" className="hidden items-center gap-1 font-mono text-[10px] text-[#A5AECB] sm:flex">
                  {breadcrumbs.map((b, i) => (
                    <span key={b.label} className="inline-flex items-center gap-1">
                      {i > 0 ? <span>/</span> : null}
                      {b.href ? (
                        <Link href={b.href} className="hover:text-[#00D4FF]">
                          {b.label}
                        </Link>
                      ) : (
                        <span className="text-[#F4F4F5]/80">{b.label}</span>
                      )}
                    </span>
                  ))}
                </nav>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Global quick-jump search */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-white/12 bg-[#10152B]/90 px-2.5 text-xs text-[#A5AECB] transition-colors hover:border-[#00D4FF]/40 hover:text-[#F4F4F5]"
              aria-label="Search dashboard modules"
            >
              <Search className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
              <span className="hidden md:inline">Jump to module…</span>
            </button>

            {/* Notifications popover */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={`Notifications (${unreadCount} unread)`}
                  className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-[#10152B]/90 text-[#F4F4F5]/85 transition-colors hover:border-[#00D4FF]/40 hover:text-[#F4F4F5]"
                >
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  {unreadCount > 0 ? (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B91C1C] px-1 font-mono text-[9px] font-bold text-[#F4F4F5]">
                      {unreadCount}
                    </span>
                  ) : null}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 border-[#00D4FF]/25 bg-[#080A20] p-2">
                <div className="flex items-center justify-between px-2 py-1.5">
                  <DropdownMenuLabel className="p-0 text-xs text-[#F4F4F5]">
                    Notifications (Demo)
                  </DropdownMenuLabel>
                  {unreadCount > 0 ? (
                    <button
                      type="button"
                      onClick={markAllAnnouncementsRead}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-[#00D4FF] hover:underline"
                    >
                      <CheckCheck className="h-3 w-3" />
                      Mark all read
                    </button>
                  ) : null}
                </div>
                <DropdownMenuSeparator />
                <div className="max-h-64 space-y-1 overflow-y-auto pt-1">
                  {announcements.slice(0, 4).map((a) => (
                    <Link
                      key={a.id}
                      href="/dashboard/announcements"
                      className={cn(
                        "block rounded-lg border px-3 py-2 text-xs transition-colors hover:bg-white/5",
                        !a.read
                          ? "border-[#00D4FF]/30 bg-[#00D4FF]/[0.06]"
                          : "border-transparent"
                      )}
                    >
                      <p className="font-medium text-[#F4F4F5]">{a.title}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#A5AECB]">
                        {a.createdAt}
                      </p>
                    </Link>
                  ))}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/announcements" className="justify-center text-xs text-[#00D4FF]">
                    View all announcements
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Profile dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/12 bg-[#10152B]/90 py-1 pr-2.5 pl-1.5 text-left transition-colors hover:border-[#00D4FF]/40"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#2563EB] to-[#00D4FF]/80 font-mono text-[10px] font-bold text-[#050610]">
                    {initials}
                  </span>
                  <span className="hidden leading-tight sm:block">
                    <span className="block max-w-[110px] truncate font-heading text-xs font-semibold text-[#F4F4F5]">
                      {profile.fullName}
                    </span>
                    <span className="block font-mono text-[9px] text-[#00D4FF] uppercase">
                      {teamRole}
                    </span>
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#A5AECB]" aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 border-[#00D4FF]/25 bg-[#080A20]">
                <DropdownMenuLabel className="font-mono text-[10px] text-[#FFC96C]">
                  DEMO PARTICIPANT · NO AUTH
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile">My Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/id-card">Digital ID Card</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">Settings</Link>
                </DropdownMenuItem>
                {showDevControls ? (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => {
                        resetDemoData();
                        router.push("/dashboard");
                      }}
                      className="text-[#FFC96C]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset Demo Data
                    </DropdownMenuItem>
                  </>
                ) : null}
                <DropdownMenuSeparator />
                <div className="px-2 py-1.5">
                  <MotionSettings className="w-full justify-center" />
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/" className="text-[#00D4FF]">
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Public Website
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLogoutOpen(true)} className="text-red-300">
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Logout (Demo)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Body */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0.01, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-7xl space-y-6"
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Global Search Dialog */}
      <AnimatePresence>
        {searchOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Jump to dashboard module"
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#050610]/75 p-4 pt-20 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#00D4FF]/35 bg-[#080A20] shadow-2xl"
            >
              <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
                <Search className="h-4 w-4 text-[#00D4FF]" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dashboard modules (e.g., team, payment, qr, pdf)..."
                  className="w-full bg-transparent text-sm text-[#F4F4F5] placeholder:text-[#A5AECB]/70 focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                  className="cursor-pointer rounded p-1 text-[#A5AECB] hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto p-2">
                {filteredNav.length === 0 ? (
                  <p className="p-4 text-center text-xs text-[#A5AECB]">
                    No dashboard module matches &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  filteredNav.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-[#F4F4F5] transition-colors hover:bg-[#00D4FF]/12"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-[#00D4FF]" />
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] text-[#A5AECB] uppercase">
                          {item.group}
                        </span>
                      </Link>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Logout confirmation */}
      <ConfirmationDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="End Demo Session?"
        description="This logs out of the local frontend preview only. No server session or real credentials are stored."
        confirmLabel="Logout (Demo)"
        destructive
        onConfirm={() => {
          setLogoutOpen(false);
          setLoggedOutPreview(true);
        }}
      />
    </div>
  );
}
