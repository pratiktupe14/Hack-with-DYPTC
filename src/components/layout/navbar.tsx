"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Shield, X } from "lucide-react";
import { motion } from "framer-motion";
import {
  ACTION_NAV_LINKS,
  MORE_DROPDOWN_LINKS,
  PRIMARY_NAV_LINKS,
} from "@/config/navigation";
import { EVENT_CONFIG } from "@/config/event";
import { useUIStore } from "@/stores/ui-store";
import { useMotionMode } from "@/components/providers/motion-provider";
import { CINEMATIC_EASE } from "@/config/animations";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "./mobile-navigation";

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const mobileMenuOpen = useUIStore((s) => s.mobileMenuOpen);
  const toggleMobileMenu = useUIStore((s) => s.toggleMobileMenu);
  const { isReduced } = useMotionMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const moreIsActive = MORE_DROPDOWN_LINKS.some((item) => isActive(item.href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-border/90 bg-midnight-navy/90 shadow-lg shadow-black/35 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-cosmic-black/82 via-cosmic-black/35 to-transparent"
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-metallic-gold"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-metallic-gold/40 bg-[color-mix(in_srgb,var(--theme-accent-primary)_22%,#080a20)] transition-transform duration-200 group-hover:scale-105 group-hover:border-metallic-gold/80 group-hover:shadow-[0_0_16px_var(--theme-glow)]">
              <Shield className="h-4.5 w-4.5 text-metallic-gold transition-transform duration-200 group-hover:rotate-6" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <span className="block font-display text-xs font-bold tracking-[0.12em] text-platinum-white uppercase transition-colors group-hover:text-metallic-gold sm:text-sm">
                {EVENT_CONFIG.shortName}
              </span>
              <span className="block font-mono text-[9px] tracking-[0.18em] text-muted-foreground uppercase">
                {EVENT_CONFIG.organizer}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 xl:flex"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "link-underline-sweep relative rounded-md px-2.5 py-2 font-heading text-xs font-medium tracking-wide whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-metallic-gold",
                    active
                      ? "text-platinum-white"
                      : "text-platinum-white/75 hover:bg-white/6 hover:text-platinum-white"
                  )}
                >
                  {item.label}
                  {active ? (
                    isReduced ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-[var(--theme-accent-tertiary)]"
                      />
                    ) : (
                      <motion.span
                        layoutId="public-nav-active-indicator"
                        aria-hidden="true"
                        transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
                        className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-[var(--theme-accent-tertiary)] shadow-[0_0_8px_var(--theme-accent-tertiary)]"
                      />
                    )
                  ) : null}
                </Link>
              );
            })}

            <DropdownMenu open={moreOpen} onOpenChange={setMoreOpen}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-expanded={moreOpen}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-2 font-heading text-xs font-medium tracking-wide whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-metallic-gold",
                    moreIsActive || moreOpen
                      ? "text-metallic-gold"
                      : "text-platinum-white/75 hover:bg-white/6 hover:text-platinum-white"
                  )}
                >
                  More
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 opacity-75 transition-transform duration-200",
                      moreOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-72 border-white/15 bg-midnight-navy/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl"
              >
                <DropdownMenuLabel className="font-mono text-[10px] tracking-[0.2em] text-metallic-gold uppercase">
                  Command Directory
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="grid max-h-[65vh] gap-0.5 overflow-y-auto">
                  {MORE_DROPDOWN_LINKS.map((item) => (
                    <DropdownMenuItem key={`${item.href}-${item.label}`} asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "group/item flex flex-col items-start gap-0.5 rounded-md px-2.5 py-2 transition-colors hover:bg-white/8",
                          isActive(item.href) && "bg-white/10 text-metallic-gold"
                        )}
                      >
                        <span className="font-heading text-xs font-semibold text-platinum-white transition-transform duration-150 group-hover/item:translate-x-0.5">
                          {item.label}
                        </span>
                        {item.description ? (
                          <span className="text-[11px] text-muted-foreground">
                            {item.description}
                          </span>
                        ) : null}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Button asChild variant="ghost" size="sm">
              <Link href={ACTION_NAV_LINKS.login.href}>
                {ACTION_NAV_LINKS.login.label}
              </Link>
            </Button>
            <Button asChild variant="cinematic" size="sm">
              <Link href={ACTION_NAV_LINKS.register.href}>
                {ACTION_NAV_LINKS.register.label}
              </Link>
            </Button>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={toggleMobileMenu}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border bg-surface-1/75 text-platinum-white transition-all duration-200 hover:border-metallic-gold/50 hover:bg-white/10 xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 transition-transform duration-200 rotate-90" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 transition-transform duration-200" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Subtle animated bottom character accent hairline on scroll */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none h-px w-full transition-opacity duration-300",
            scrolled ? "opacity-80" : "opacity-0"
          )}
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, var(--theme-accent-primary) 30%, var(--theme-accent-tertiary) 55%, var(--theme-accent-secondary) 75%, transparent 100%)",
          }}
        />
      </header>
      <MobileNavigation />
    </>
  );
}
