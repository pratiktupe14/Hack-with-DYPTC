"use client";

import Link from "next/link";
import { ChevronDown, ExternalLink, Layers } from "lucide-react";
import type { PortalThemeConfig } from "@/config/portals";
import { PORTAL_LINKS } from "@/config/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function UserMenu({ portal }: { portal: PortalThemeConfig }) {
  const initials = portal.demoUserName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface-0/70 py-1 pr-2.5 pl-1.5 text-left transition-colors hover:bg-white/10"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-md font-mono text-[10px] font-bold text-platinum-white"
            style={{ backgroundColor: `${portal.accentPrimary}55` }}
          >
            {initials}
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-heading text-xs font-semibold text-platinum-white">
              {portal.demoUserName}
            </span>
            <span className="block font-mono text-[9px] uppercase text-muted-foreground">
              {portal.role}
            </span>
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>Demo View — No Auth Active</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {PORTAL_LINKS.map((link) => (
          <DropdownMenuItem key={link.href} asChild>
            <Link href={link.href} className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              {link.label}
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/" className="flex items-center gap-2 text-metallic-gold">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Return to Public Site
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
