"use client";

import { useState } from "react";
import type { PortalRole } from "@/types/event";
import { PORTAL_CONFIGS } from "@/config/portals";
import { DashboardSidebar } from "./dashboard-sidebar";
import { DashboardHeader } from "./dashboard-header";
import {
  DashboardBreadcrumbs,
  type BreadcrumbItem,
} from "./dashboard-breadcrumbs";
import { DashboardMobileNavigation } from "./dashboard-mobile-navigation";
import { cn } from "@/lib/utils";

export interface DashboardLayoutProps {
  role: PortalRole;
  breadcrumbs?: BreadcrumbItem[];
  activeHref?: string;
  children: React.ReactNode;
  className?: string;
}

export function DashboardLayout({
  role,
  breadcrumbs,
  activeHref,
  children,
  className,
}: DashboardLayoutProps) {
  const portal = PORTAL_CONFIGS[role];
  const [mobileOpen, setMobileOpen] = useState(false);

  const portalStyle: React.CSSProperties = {
    ["--portal-accent" as string]: portal.accentPrimary,
    ["--portal-accent-secondary" as string]: portal.accentSecondary,
  };

  return (
    <div
      style={portalStyle}
      className={cn("flex min-h-screen bg-cosmic-black text-platinum-white", className)}
    >
      <DashboardSidebar portal={portal} activeHref={activeHref} />
      <DashboardMobileNavigation
        portal={portal}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          portal={portal}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <div className="mb-5">
              <DashboardBreadcrumbs items={breadcrumbs} />
            </div>
          ) : null}
          {children}
        </main>
      </div>
    </div>
  );
}
