"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  ExternalLink,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import { isDevPreviewEnabled } from "@/lib/dev-preview";
import { COMMAND_STORAGE_KEY, useCommandStore } from "@/stores/command-store";
import { useParticipantStore } from "@/stores/participant-store";
import { JUDGE_NAV_GROUPS, JUDGE_NAV_ITEMS } from "./judge-nav";
import { JudgeBadge } from "./judge-primitives";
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
import { MotionSettings } from "@/components/motion/motion-settings";
import { cn } from "@/lib/utils";

export function JudgeShell({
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
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  const judges = useCommandStore((s) => s.judges);
  const announcements = useCommandStore((s) => s.announcements);
  const evaluations = useCommandStore((s) => s.evaluations);
  const judgePreferences = useCommandStore((s) => s.judgePreferences);
  const updateJudgePreferences = useCommandStore((s) => s.updateJudgePreferences);
  const resetCommandDemo = useCommandStore((s) => s.resetCommandDemo);

  const activeJudge = useMemo(
    () => judges.find((j) => j.id === judgePreferences.activeJudgeId) ?? judges[0],
    [judges, judgePreferences.activeJudgeId]
  );

  // Hydration + cross-tab synchronization via storage event & BroadcastChannel
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));

    const onStorage = (e: StorageEvent) => {
      if (e.key === COMMAND_STORAGE_KEY) {
        void useCommandStore.persist.rehydrate();
      }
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

    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("keydown", onKey);
      bc?.close();
    };
  }, []);

  const juryBriefings = useMemo(
    () =>
      announcements.filter(
        (a) => a.audience === "Judges" || a.audience === "All participants"
      ),
    [announcements]
  );

  const unreadBriefings = useMemo(
    () =>
      juryBriefings.filter((a) => !judgePreferences.readAnnouncementIds.includes(a.id)).length,
    [juryBriefings, judgePreferences.readAnnouncementIds]
  );

  const reopenCount = useMemo(
    () => evaluations.filter((e) => e.status === "Reopen Requested").length,
    [evaluations]
  );

  const filteredNav = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return JUDGE_NAV_ITEMS;
    return JUDGE_NAV_ITEMS.filter(
      (n) => n.label.toLowerCase().includes(q) || n.group.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const sidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-400/15 px-4">
        <Link
          href="/judge"
          onClick={() => isMobile && setMobileOpen(false)}
          className="flex min-w-0 items-center gap-2.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DC2626]/55 bg-[#DC2626]/15 text-[#EF4444]">
            <Crosshair className="h-4 w-4" aria-hidden="true" />
          </span>
          {!collapsed || isMobile ? (
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-bold tracking-wider text-[#F4F4F5] uppercase">
                {EVENT_CONFIG.shortName}
              </p>
              <p className="truncate font-mono text-[9.5px] text-[#CBD5E1]">
                War Machine Jury
              </p>
            </div>
          ) : null}
        </Link>
        {isMobile ? (
          <button
            type="button"
            aria-label="Close judge menu"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-slate-400/20"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((c) => !c)}
            className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-slate-400/15 text-[#94A3B8] hover:text-[#F4F4F5] lg:inline-flex"
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>

      <nav aria-label="Judge navigation" className="flex-1 space-y-4 overflow-y-auto px-2.5 py-4">
        {JUDGE_NAV_GROUPS.map((group) => {
          const items = JUDGE_NAV_ITEMS.filter((i) => i.group === group);
          return (
            <div key={group} className="space-y-0.5">
              {!collapsed || isMobile ? (
                <p className="px-2.5 pb-1 font-mono text-[9px] font-medium tracking-[0.18em] text-[#94A3B8]/80 uppercase">
                  {group}
                </p>
              ) : null}
              {items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/judge"
                    ? pathname === "/judge"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={collapsed && !isMobile ? item.label : undefined}
                    onClick={() => isMobile && setMobileOpen(false)}
                    className={cn(
                      "flex min-h-9 items-center gap-2.5 rounded-lg px-2.5 font-heading text-xs font-medium transition-colors",
                      collapsed && !isMobile ? "justify-center px-0" : "",
                      active
                        ? "bg-slate-300/12 text-[#F4F4F5] shadow-[inset_2px_0_0_#DC2626]"
                        : "text-[#CBD5E1]/75 hover:bg-white/[0.06] hover:text-[#F4F4F5]"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-3.5 w-3.5 shrink-0",
                        active ? "text-[#EF4444]" : "text-[#94A3B8]"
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

      <div className="shrink-0 space-y-2 border-t border-slate-400/15 p-3">
        {showDevControls && (!collapsed || isMobile) ? (
          <div className="rounded-lg border border-[#DC2626]/35 bg-[#DC2626]/[0.07] p-2.5">
            <label
              htmlFor={isMobile ? "jdg-switch-m" : "jdg-switch-d"}
              className="flex items-center gap-1 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#FCA5A5] uppercase"
            >
              <Sparkles className="h-3 w-3" />
              Dev Judge Slot
            </label>
            <select
              id={isMobile ? "jdg-switch-m" : "jdg-switch-d"}
              aria-label="Switch demo judge slot"
              value={activeJudge?.id ?? ""}
              onChange={(e) => updateJudgePreferences({ activeJudgeId: e.target.value })}
              className="mt-1 w-full rounded border border-slate-400/20 bg-[#07090F] px-2 py-1 font-mono text-[10px] text-[#F4F4F5]"
            >
              {judges.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.id}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className={cn(
            "flex min-h-8.5 w-full cursor-pointer items-center gap-2 rounded-lg border border-slate-400/15 bg-white/[0.03] px-3 text-xs text-[#CBD5E1] hover:border-[#DC2626]/55 hover:bg-[#DC2626]/15 hover:text-red-200",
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
      <div className="flex min-h-screen bg-[#07090F] text-[#F4F4F5]">
        <div className="hidden w-64 shrink-0 border-r border-slate-400/15 bg-[#0C101A] lg:block" />
        <div className="flex-1 p-6">
          <div className="h-8 w-64 animate-pulse rounded bg-[#111622]" />
        </div>
      </div>
    );
  }

  if (loggedOut) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#07090F] p-6 text-center text-[#F4F4F5]">
        <div className="max-w-md space-y-4 rounded-2xl border border-[#DC2626]/40 bg-[#111622] p-8">
          <Crosshair className="mx-auto h-10 w-10 text-[#EF4444]" />
          <h1 className="font-display text-2xl font-bold">Judge Demo Ended</h1>
          <p className="text-sm text-[#CBD5E1]">
            Local frontend preview session closed. No authentication token existed.
          </p>
          <div className="flex justify-center gap-3">
            <Button onClick={() => setLoggedOut(false)} className="bg-[#DC2626] text-white hover:bg-[#B91C1C]">
              Re-enter Jury Console
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Public Site</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const badgeCount = unreadBriefings + reopenCount;

  return (
    <div className="relative flex min-h-screen bg-[#07090F] text-[#F4F4F5]">
      {/* Restrained War Machine gunmetal & crimson ambient sheen (no green, no geometry) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 88% 0%, rgba(220,38,38,0.12) 0%, transparent 60%), radial-gradient(ellipse 55% 40% at 8% 100%, rgba(148,163,184,0.08) 0%, transparent 65%)",
        }}
      />

      <aside
        className={cn(
          "sticky top-0 z-30 hidden h-screen shrink-0 border-r border-slate-400/15 bg-[#0C101A]/95 backdrop-blur-md transition-[width] duration-200 lg:block",
          collapsed ? "w-[68px]" : "w-64"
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
              className="absolute inset-0 bg-[#07090F]/85 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.2 }}
              className="absolute top-0 left-0 h-full w-full max-w-xs border-r border-slate-400/20 bg-[#0C101A]"
            >
              {sidebarContent(true)}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-400/15 bg-[#0C101A]/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Open judge menu"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-400/20 bg-[#111622] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate font-heading text-sm font-semibold text-[#F4F4F5] sm:text-base">
                  {pageTitle}
                </h1>
                <span className="hidden shrink-0 sm:inline-flex">
                  <JudgeBadge label={activeJudge?.availability ?? "Available"} />
                </span>
              </div>
              {breadcrumbs && breadcrumbs.length > 0 ? (
                <nav
                  aria-label="Breadcrumb"
                  className="hidden items-center gap-1 font-mono text-[10px] text-[#94A3B8] sm:flex"
                >
                  {breadcrumbs.map((b, i) => (
                    <span key={b.label} className="inline-flex items-center gap-1">
                      {i > 0 ? <span>/</span> : null}
                      {b.href ? (
                        <Link href={b.href} className="hover:text-[#F4F4F5]">
                          {b.label}
                        </Link>
                      ) : (
                        <span className="text-[#CBD5E1]">{b.label}</span>
                      )}
                    </span>
                  ))}
                </nav>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Quick jump search"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-400/18 bg-[#111622] px-2.5 text-xs text-[#94A3B8] hover:border-[#DC2626]/45 hover:text-[#F4F4F5]"
            >
              <Search className="h-3.5 w-3.5 text-[#EF4444]" />
              <span className="hidden md:inline">Jump to 14 modules…</span>
              <kbd className="hidden rounded border border-slate-400/20 px-1 font-mono text-[9px] lg:inline">
                ⌘K
              </kbd>
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Judge notifications"
                  className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-400/18 bg-[#111622] hover:border-[#DC2626]/45"
                >
                  <Bell className="h-4 w-4" />
                  {badgeCount > 0 ? (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DC2626] px-1 font-mono text-[9px] font-bold text-white">
                      {badgeCount}
                    </span>
                  ) : null}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 border-slate-400/25 bg-[#0C101A] p-2">
                <DropdownMenuLabel className="text-xs text-[#F4F4F5]">
                  Jury Briefings &amp; Reopen Queue
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-60 space-y-1 overflow-y-auto pt-1">
                  {reopenCount > 0 ? (
                    <Link
                      href="/judge/locks"
                      className="block rounded border border-[#DC2626]/35 bg-[#DC2626]/10 px-3 py-2 text-xs text-[#FCA5A5]"
                    >
                      {reopenCount} evaluation reopen request(s) pending
                    </Link>
                  ) : null}
                  {juryBriefings.slice(0, 4).map((a) => (
                    <div
                      key={a.id}
                      className="rounded border border-white/5 bg-[#111622] px-3 py-2 text-xs"
                    >
                      <p className="font-medium text-[#F4F4F5]">{a.title}</p>
                      <p className="line-clamp-2 text-[10px] text-[#94A3B8]">{a.body}</p>
                    </div>
                  ))}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/judge/announcements" className="justify-center text-xs text-[#CBD5E1]">
                    View All Briefings
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-400/18 bg-[#111622] py-1 pr-2.5 pl-1.5"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#DC2626]/40 bg-[#DC2626]/20 font-mono text-[10px] font-bold text-[#F4F4F5]">
                    WM
                  </span>
                  <span className="hidden text-left leading-tight sm:block">
                    <span className="block max-w-[125px] truncate text-xs font-semibold text-[#F4F4F5]">
                      {activeJudge?.id ?? "DEMO-JDG-01"}
                    </span>
                    <span className="block font-mono text-[9px] text-[#FCA5A5] uppercase">
                      Demo Evaluator
                    </span>
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#94A3B8]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 border-slate-400/25 bg-[#0C101A]">
                <DropdownMenuLabel className="font-mono text-[10px] text-[#FCA5A5]">
                  DEMO JUDGE · NO AUTH
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/admin/evaluation">Sync: Admin Evaluation</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/announcements">View Participant Feed</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/judge/profile">Profile &amp; Settings</Link>
                </DropdownMenuItem>
                {showDevControls ? (
                  <DropdownMenuItem onClick={resetCommandDemo} className="text-[#FCA5A5]">
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Synced Demo Data
                  </DropdownMenuItem>
                ) : null}
                <DropdownMenuSeparator />
                <div className="px-2 py-1.5">
                  <MotionSettings className="w-full justify-center" />
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/" className="text-[#CBD5E1]">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Public Website
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLogoutOpen(true)} className="text-red-300">
                  <LogOut className="h-3.5 w-3.5" />
                  Logout (Demo)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="min-w-0 flex-1 p-4 sm:p-6">
          <motion.div
            key={pathname}
            initial={{ opacity: 0.01, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[1440px] space-y-6"
          >
            {children}
          </motion.div>
        </main>
      </div>

      <AnimatePresence>
        {searchOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#07090F]/82 p-4 pt-20 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#DC2626]/35 bg-[#0C101A] shadow-2xl"
            >
              <div className="flex items-center gap-2 border-b border-slate-400/15 px-4 py-3">
                <Search className="h-4 w-4 text-[#EF4444]" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Jump to any of the 14 judge modules..."
                  className="w-full bg-transparent text-sm text-[#F4F4F5] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="cursor-pointer p-1 text-[#94A3B8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {filteredNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-[#F4F4F5] hover:bg-slate-300/12"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-3.5 w-3.5 text-[#EF4444]" />
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-[#94A3B8] uppercase">
                        {item.group}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <ConfirmationDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="End Judge Demo Session?"
        description="Local frontend preview only — no server session exists."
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
