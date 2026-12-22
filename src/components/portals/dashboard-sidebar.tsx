"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import type { PortalThemeConfig } from "@/config/portals";
import { EVENT_CONFIG } from "@/config/event";
import { PortalIcon } from "./portal-icon";
import { cn } from "@/lib/utils";

export function DashboardSidebar({
  portal,
  activeHref,
  className,
}: {
  portal: PortalThemeConfig;
  activeHref?: string;
  className?: string;
}) {
  return (
    <aside
      aria-label={`${portal.name} sidebar`}
      className={cn(
        "hidden w-64 shrink-0 flex-col border-r border-border bg-midnight-navy/95 lg:flex",
        className
      )}
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-lg border"
          style={{
            borderColor: `${portal.accentPrimary}88`,
            backgroundColor: `${portal.accentPrimary}26`,
          }}
        >
          <Shield className="h-4 w-4" style={{ color: portal.accentPrimary }} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-xs font-bold tracking-wider text-platinum-white uppercase">
            {EVENT_CONFIG.shortName}
          </p>
          <p className="truncate font-mono text-[10px] text-muted-foreground">
            {portal.codename}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <p className="px-2.5 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {portal.role} Modules
        </p>
        {portal.navItems.map((item, idx) => {
          const isActive = activeHref ? activeHref === item.href : idx === 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-10 items-center gap-2.5 rounded-lg px-3 font-heading text-xs font-medium tracking-wide transition-colors",
                isActive
                  ? "bg-white/10 text-platinum-white"
                  : "text-muted-foreground hover:bg-white/5 hover:text-platinum-white"
              )}
              style={
                isActive
                  ? { boxShadow: `inset 2px 0 0 ${portal.accentPrimary}` }
                  : undefined
              }
            >
              <PortalIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-lg border border-border bg-surface-0/70 p-3 text-[11px] text-muted-foreground">
          <p className="font-mono text-[10px] uppercase tracking-wider text-metallic-gold">
            {portal.badgeText}
          </p>
          <p className="mt-1 leading-snug">
            Frontend shell only. Local demo data resets on reload.
          </p>
        </div>
      </div>
    </aside>
  );
}
