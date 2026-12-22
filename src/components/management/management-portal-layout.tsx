"use client";

import { useEffect, useMemo, useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LogOut,
  Menu,
  Search,
  Shield,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { ManagementStatusBadge } from "./management-primitives";
import { MotionSettings } from "@/components/motion/motion-settings";
import { cn } from "@/lib/utils";

export interface ManagementNavItem {
  label: string;
  href: string;
  group: string;
  icon: ComponentType<{ className?: string }>;
  badge?: number;
}

export interface ManagementNotificationItem {
  id: string;
  title: string;
  subtitle: string;
  href?: string;
}

export interface ManagementPortalLayoutProps {
  portalLabel: string;
  portalSubtitle: string;
  portalHomeHref: string;
  profileHref: string;
  navItems: ManagementNavItem[];
  navGroups: readonly string[];
  pageTitle: string;
  pageBadge?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  userName: string;
  userRole: string;
  userAvatarUrl?: string | null;
  userInitials: string;
  searchPlaceholder?: string;
  notifications?: ManagementNotificationItem[];
  notificationCount?: number;
  notificationsHref?: string;
  notificationsLabel?: string;
  sidebarExtra?: (collapsed: boolean, isMobile: boolean) => React.ReactNode;
  menuExtra?: React.ReactNode;
  onSyncTrigger?: () => void;
  children: React.ReactNode;
}

export function ManagementSidebar({
  portalSubtitle,
  portalHomeHref,
  profileHref,
  navItems,
  navGroups,
  userName,
  userRole,
  userAvatarUrl,
  userInitials,
  collapsed,
  isMobile,
  onToggleCollapse,
  onCloseMobile,
  onLogoutClick,
  sidebarExtra,
}: {
  portalSubtitle: string;
  portalHomeHref: string;
  profileHref: string;
  navItems: ManagementNavItem[];
  navGroups: readonly string[];
  userName: string;
  userRole: string;
  userAvatarUrl?: string | null;
  userInitials: string;
  collapsed: boolean;
  isMobile: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onLogoutClick: () => void;
  sidebarExtra?: (collapsed: boolean, isMobile: boolean) => React.ReactNode;
}) {
  const pathname = usePathname();
  const [closedGroups, setClosedGroups] = useState<Record<string, boolean>>({});
  const expanded = !collapsed || isMobile;

  return (
    <div className="flex h-full flex-col bg-white text-[#0F172A]">
      {/* Brand header */}
      <div className="flex h-[72px] shrink-0 items-center justify-between gap-2 border-b border-[#E2E8F0] px-4">
        <Link
          href={portalHomeHref}
          onClick={() => isMobile && onCloseMobile()}
          className="flex min-w-0 items-center gap-2.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#1D4ED8] to-[#1E3A8A] text-white shadow-sm">
            <Shield className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          {expanded ? (
            <div className="min-w-0">
              <p className="mgmt-brand truncate text-[11px] font-bold tracking-wider text-[#1E3A8A] uppercase">
                {EVENT_CONFIG.shortName}
              </p>
              <p className="truncate text-[11px] font-medium text-[#F97316]">
                {portalSubtitle}
              </p>
            </div>
          ) : null}
        </Link>

        {isMobile ? (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={onCloseMobile}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={onToggleCollapse}
            className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:bg-[#EFF6FF] hover:text-[#1D4ED8] lg:inline-flex"
          >
            {collapsed ? (
              <ChevronRight className="h-3.5 w-3.5" />
            ) : (
              <ChevronLeft className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

      {/* Scrollable collapsible nav groups */}
      <nav aria-label={`${portalSubtitle} navigation`} className="flex-1 space-y-3 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => {
          const items = navItems.filter((i) => i.group === group);
          if (items.length === 0) return null;
          const isGroupClosed = Boolean(closedGroups[group]) && expanded;

          return (
            <div key={group} className="space-y-1">
              {expanded ? (
                <button
                  type="button"
                  onClick={() =>
                    setClosedGroups((prev) => ({ ...prev, [group]: !prev[group] }))
                  }
                  className="flex w-full cursor-pointer items-center justify-between px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase hover:text-[#1D4ED8]"
                >
                  <span>{group}</span>
                  <ChevronDown
                    className={cn(
                      "h-3 w-3 transition-transform",
                      isGroupClosed ? "-rotate-90" : ""
                    )}
                  />
                </button>
              ) : null}

              {!isGroupClosed
                ? items.map((item) => {
                    const Icon = item.icon;
                    const active =
                      item.href === portalHomeHref
                        ? pathname === portalHomeHref
                        : pathname === item.href ||
                          pathname.startsWith(`${item.href}/`);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        title={!expanded ? item.label : undefined}
                        onClick={() => isMobile && onCloseMobile()}
                        className={cn(
                          "relative flex min-h-9 items-center gap-2.5 rounded-[10px] px-2.5 text-[13px] font-medium transition-colors",
                          !expanded ? "justify-center px-0" : "",
                          active
                            ? "bg-[#EFF6FF] font-semibold text-[#1D4ED8]"
                            : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                        )}
                      >
                        {active ? (
                          <motion.span
                            layoutId="mgmt-sidebar-active-bar"
                            aria-hidden="true"
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute top-1.5 bottom-1.5 left-0 w-[3px] rounded-r-full bg-[#F97316]"
                          />
                        ) : null}
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-[#1D4ED8]" : "text-[#64748B]"
                          )}
                        />
                        {expanded ? (
                          <>
                            <span className="min-w-0 flex-1 truncate">{item.label}</span>
                            {typeof item.badge === "number" && item.badge > 0 ? (
                              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFF7ED] px-1.5 font-mono text-[10px] font-semibold text-[#C2410C]">
                                {item.badge}
                              </span>
                            ) : null}
                          </>
                        ) : null}
                      </Link>
                    );
                  })
                : null}
            </div>
          );
        })}
      </nav>

      {/* Bottom profile + logout */}
      <div className="shrink-0 space-y-2 border-t border-[#E2E8F0] bg-[#F8FAFC] p-3">
        {sidebarExtra ? sidebarExtra(collapsed, isMobile) : null}

        {expanded ? (
          <Link
            href={profileHref}
            onClick={() => isMobile && onCloseMobile()}
            className="flex items-center gap-2.5 rounded-[10px] border border-[#E2E8F0] bg-white p-2 transition-colors hover:border-[#1D4ED8]/40"
          >
            {userAvatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={userAvatarUrl}
                alt={userName}
                className="h-8 w-8 shrink-0 rounded-full border border-[#E2E8F0] object-cover"
              />
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] font-mono text-[11px] font-semibold text-[#1D4ED8]">
                {userInitials}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[#0F172A]">{userName}</p>
              <p className="truncate text-[10px] font-medium text-[#64748B]">{userRole}</p>
            </div>
          </Link>
        ) : null}

        <button
          type="button"
          onClick={onLogoutClick}
          className={cn(
            "flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#475569] transition-colors hover:border-[#DC2626]/40 hover:bg-[#FEF2F2] hover:text-[#DC2626]",
            !expanded ? "justify-center px-0" : ""
          )}
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          {expanded ? <span>Logout (Demo)</span> : null}
        </button>
      </div>
    </div>
  );
}

export function ManagementHeader({
  pageTitle,
  pageBadge,
  breadcrumbs,
  searchPlaceholder,
  notifications = [],
  notificationCount = 0,
  notificationsHref,
  notificationsLabel = "Notifications",
  userName,
  userRole,
  userAvatarUrl,
  userInitials,
  profileHref,
  portalLabel,
  menuExtra,
  onOpenMobile,
  onOpenSearch,
  onLogoutClick,
}: {
  pageTitle: string;
  pageBadge?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  searchPlaceholder: string;
  notifications?: ManagementNotificationItem[];
  notificationCount?: number;
  notificationsHref?: string;
  notificationsLabel?: string;
  userName: string;
  userRole: string;
  userAvatarUrl?: string | null;
  userInitials: string;
  profileHref: string;
  portalLabel: string;
  menuExtra?: React.ReactNode;
  onOpenMobile: () => void;
  onOpenSearch: () => void;
  onLogoutClick: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-[72px] shrink-0 items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8 print:hidden">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={onOpenMobile}
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] lg:hidden"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="mgmt-heading truncate text-sm sm:text-lg">{pageTitle}</h1>
            {pageBadge ? (
              <span className="hidden shrink-0 sm:inline-flex">
                <ManagementStatusBadge label={pageBadge} />
              </span>
            ) : null}
          </div>
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <nav
              aria-label="Breadcrumb"
              className="hidden items-center gap-1.5 text-[11px] font-medium text-[#64748B] sm:flex"
            >
              {breadcrumbs.map((b, i) => (
                <span key={b.label} className="inline-flex items-center gap-1.5">
                  {i > 0 ? <span className="text-[#CBD5E1]">/</span> : null}
                  {b.href ? (
                    <Link href={b.href} className="transition-colors hover:text-[#1D4ED8]">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-[#0F172A]">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
        <button
          type="button"
          aria-label="Global search"
          onClick={onOpenSearch}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#64748B] transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
        >
          <Search className="h-4 w-4 text-[#1D4ED8]" />
          <span className="hidden md:inline">{searchPlaceholder}</span>
          <kbd className="hidden rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono text-[9px] text-[#475569] lg:inline">
            ⌘K
          </kbd>
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label={notificationsLabel}
              className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
            >
              <Bell className="h-4 w-4" />
              {notificationCount > 0 ? (
                <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#F97316] px-1 font-mono text-[9px] font-bold text-white shadow-sm">
                  {notificationCount}
                </span>
              ) : null}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-80 rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#0F172A] shadow-lg"
          >
            <DropdownMenuLabel className="text-xs font-semibold text-[#0F172A]">
              {notificationsLabel}
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[#E2E8F0]" />
            <div className="max-h-64 space-y-1 overflow-y-auto pt-1">
              {notifications.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-[#64748B]">
                  No recent alerts.
                </p>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-lg border border-[#F1F5F9] bg-[#F8FAFC] px-3 py-2 text-xs"
                  >
                    <p className="font-semibold text-[#0F172A]">{n.title}</p>
                    <p className="text-[11px] text-[#64748B]">{n.subtitle}</p>
                  </div>
                ))
              )}
            </div>
            {notificationsHref ? (
              <>
                <DropdownMenuSeparator className="bg-[#E2E8F0]" />
                <DropdownMenuItem asChild>
                  <Link
                    href={notificationsHref}
                    className="justify-center text-xs font-semibold text-[#1D4ED8]"
                  >
                    View All Updates
                  </Link>
                </DropdownMenuItem>
              </>
            ) : null}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-white p-1 transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#F8FAFC] sm:pr-2.5 sm:pl-1.5"
            >
              {userAvatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={userAvatarUrl}
                  alt={userName}
                  className="h-7 w-7 rounded-full border border-[#E2E8F0] object-cover"
                />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1D4ED8] font-mono text-[10px] font-bold text-white">
                  {userInitials}
                </span>
              )}
              <span className="hidden text-left leading-tight sm:block">
                <span className="block max-w-[120px] truncate text-xs font-semibold text-[#0F172A]">
                  {userName}
                </span>
                <span className="block text-[10px] font-semibold text-[#F97316]">
                  {userRole}
                </span>
              </span>
              <ChevronDown className="hidden h-3.5 w-3.5 text-[#64748B] sm:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-60 rounded-xl border border-[#E2E8F0] bg-white p-1.5 text-[#0F172A] shadow-lg"
          >
            <DropdownMenuLabel className="font-mono text-[10px] text-[#C2410C]">
              {portalLabel} · DEMO
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[#E2E8F0]" />
            <DropdownMenuItem asChild>
              <Link href={profileHref} className="font-medium text-[#0F172A]">
                My Profile
              </Link>
            </DropdownMenuItem>
            {menuExtra}
            <DropdownMenuSeparator className="bg-[#E2E8F0]" />
            <div className="px-2 py-1.5">
              <MotionSettings tone="light" className="w-full justify-center" />
            </div>
            <DropdownMenuSeparator className="bg-[#E2E8F0]" />
            <DropdownMenuItem asChild>
              <Link href="/" className="font-medium text-[#1D4ED8]">
                <ExternalLink className="h-3.5 w-3.5" />
                Public Website (Dark)
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onLogoutClick} className="font-medium text-[#DC2626]">
              <LogOut className="h-3.5 w-3.5" />
              Logout (Demo)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export function ManagementPortalLayout({
  portalLabel,
  portalSubtitle,
  portalHomeHref,
  profileHref,
  navItems,
  navGroups,
  pageTitle,
  pageBadge,
  breadcrumbs,
  userName,
  userRole,
  userAvatarUrl,
  userInitials,
  searchPlaceholder = "Search modules…",
  notifications,
  notificationCount,
  notificationsHref,
  notificationsLabel,
  sidebarExtra,
  menuExtra,
  onSyncTrigger,
  children,
}: ManagementPortalLayoutProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  // Scoped light-theme lifecycle for Radix portals + cross-tab sync
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    document.body.dataset.portalTheme = "light";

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

    const onStorage = () => onSyncTrigger?.();
    window.addEventListener("storage", onStorage);

    let bc: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      try {
        bc = new BroadcastChannel("hwd-2027-sync");
        bc.onmessage = () => onSyncTrigger?.();
      } catch {
        bc = null;
      }
    }

    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("storage", onStorage);
      bc?.close();
      delete document.body.dataset.portalTheme;
    };
  }, [onSyncTrigger]);

  const filteredNav = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return navItems;
    return navItems.filter(
      (n) =>
        n.label.toLowerCase().includes(q) || n.group.toLowerCase().includes(q)
    );
  }, [navItems, searchQuery]);

  if (!mounted) {
    return (
      <div className="mgmt-light flex min-h-screen bg-[#F5F7FB] text-[#0F172A]">
        <div className="hidden w-[260px] shrink-0 border-r border-[#E2E8F0] bg-white lg:block" />
        <div className="flex-1 p-6 lg:p-8">
          <div className="h-8 w-64 animate-pulse rounded-lg bg-[#E2E8F0]" />
        </div>
      </div>
    );
  }

  if (loggedOut) {
    return (
      <div className="mgmt-light flex min-h-screen flex-col items-center justify-center bg-[#F5F7FB] p-6 text-center text-[#0F172A]">
        <div className="max-w-md space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
            <Shield className="h-6 w-6" />
          </span>
          <h1 className="mgmt-heading text-xl">{portalLabel} Demo Ended</h1>
          <p className="text-sm text-[#475569]">
            Local frontend preview session closed. No server authentication token existed.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setLoggedOut(false)}
              className="cursor-pointer rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
            >
              Re-enter Portal
            </button>
            <Link
              href="/"
              className="rounded-[10px] border border-[#1D4ED8]/30 bg-white px-4 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
            >
              Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mgmt-light flex min-h-screen bg-[#F5F7FB] text-[#0F172A]">
      <aside
        className={cn(
          "sticky top-0 z-30 hidden h-screen shrink-0 border-r border-[#E2E8F0] bg-white transition-[width] duration-200 lg:block print:hidden",
          collapsed ? "w-[76px]" : "w-[260px]"
        )}
      >
        <ManagementSidebar
          portalSubtitle={portalSubtitle}
          portalHomeHref={portalHomeHref}
          profileHref={profileHref}
          navItems={navItems}
          navGroups={navGroups}
          userName={userName}
          userRole={userRole}
          userAvatarUrl={userAvatarUrl}
          userInitials={userInitials}
          collapsed={collapsed}
          isMobile={false}
          onToggleCollapse={() => setCollapsed((c) => !c)}
          onCloseMobile={() => setMobileOpen(false)}
          onLogoutClick={() => setLogoutOpen(true)}
          sidebarExtra={sidebarExtra}
        />
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.2 }}
              className="absolute top-0 left-0 h-full w-full max-w-[280px] border-r border-[#E2E8F0] bg-white shadow-xl"
            >
              <ManagementSidebar
                portalSubtitle={portalSubtitle}
                portalHomeHref={portalHomeHref}
                profileHref={profileHref}
                navItems={navItems}
                navGroups={navGroups}
                userName={userName}
                userRole={userRole}
                userAvatarUrl={userAvatarUrl}
                userInitials={userInitials}
                collapsed={false}
                isMobile
                onToggleCollapse={() => setCollapsed((c) => !c)}
                onCloseMobile={() => setMobileOpen(false)}
                onLogoutClick={() => setLogoutOpen(true)}
                sidebarExtra={sidebarExtra}
              />
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <ManagementHeader
          pageTitle={pageTitle}
          pageBadge={pageBadge}
          breadcrumbs={breadcrumbs}
          searchPlaceholder={searchPlaceholder}
          notifications={notifications}
          notificationCount={notificationCount}
          notificationsHref={notificationsHref}
          notificationsLabel={notificationsLabel}
          userName={userName}
          userRole={userRole}
          userAvatarUrl={userAvatarUrl}
          userInitials={userInitials}
          profileHref={profileHref}
          portalLabel={portalLabel}
          menuExtra={menuExtra}
          onOpenMobile={() => setMobileOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onLogoutClick={() => setLogoutOpen(true)}
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0.01, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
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
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#0F172A]/45 p-4 pt-20 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] px-4 py-3">
                <Search className="h-4 w-4 text-[#1D4ED8]" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full border-0 bg-transparent text-sm text-[#0F172A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="cursor-pointer rounded-md p-1 text-[#64748B] hover:bg-[#F1F5F9]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {filteredNav.length === 0 ? (
                  <p className="py-6 text-center text-xs text-[#64748B]">
                    No modules match &ldquo;{searchQuery}&rdquo;.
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
                        className="flex items-center justify-between rounded-[10px] px-3 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-[#1D4ED8]" />
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] text-[#64748B] uppercase">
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

      <ConfirmationDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title={`End ${portalLabel} Demo Session?`}
        description="Local frontend preview only — no real authentication token exists."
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
