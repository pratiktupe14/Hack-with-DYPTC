"use client";

import { Menu } from "lucide-react";
import type { PortalThemeConfig } from "@/config/portals";
import { Badge } from "@/components/ui/badge";
import { NotificationPanel } from "./notification-panel";
import { UserMenu } from "./user-menu";

export function DashboardHeader({
  portal,
  onOpenMobileMenu,
}: {
  portal: PortalThemeConfig;
  onOpenMobileMenu: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-cosmic-black/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open portal navigation"
          onClick={onOpenMobileMenu}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-1 text-platinum-white lg:hidden"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate font-heading text-sm font-semibold text-platinum-white sm:text-base">
              {portal.name}
            </h1>
            <Badge variant="gold" className="hidden sm:inline-flex">
              {portal.badgeText}
            </Badge>
          </div>
          <p className="hidden truncate font-mono text-[10px] text-muted-foreground sm:block">
            {portal.codename} · Local Frontend Shell
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <NotificationPanel />
        <UserMenu portal={portal} />
      </div>
    </header>
  );
}
