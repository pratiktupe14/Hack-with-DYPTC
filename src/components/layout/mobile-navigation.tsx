"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Shield, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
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
import { MotionSettings } from "@/components/motion/motion-settings";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const pathname = usePathname() ?? "/";
  const open = useUIStore((s) => s.mobileMenuOpen);
  const setOpen = useUIStore((s) => s.setMobileMenuOpen);
  const { isReduced } = useMotionMode();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <AnimatePresence>
      {open ? (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 xl:hidden"
        >
          <motion.div
            initial={isReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-cosmic-black/82 backdrop-blur-sm"
          />
          <motion.nav
            initial={isReduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={isReduced ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
            data-lenis-prevent
            className="absolute top-0 right-0 flex h-full w-full max-w-xs flex-col border-l border-border bg-midnight-navy text-platinum-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-metallic-gold/40 bg-cosmic-purple/20">
                  <Shield className="h-4 w-4 text-metallic-gold" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold tracking-wider uppercase">
                    {EVENT_CONFIG.shortName}
                  </p>
                  <p className="font-mono text-[10px] text-muted-foreground">
                    {EVENT_CONFIG.edition}
                  </p>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border text-platinum-white transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5">
              <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Primary
              </p>
              <ul className="space-y-1">
                {PRIMARY_NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={isReduced ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.24), ease: CINEMATIC_EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center justify-between rounded-lg px-3 font-heading text-sm font-medium transition-colors",
                        isActive(item.href)
                          ? "bg-[color-mix(in_srgb,var(--theme-accent-primary)_24%,transparent)] text-platinum-white"
                          : "text-platinum-white/80 hover:bg-white/8 hover:text-platinum-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-40" aria-hidden="true" />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <p className="mt-6 px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Explore More
              </p>
              <ul className="space-y-1">
                {MORE_DROPDOWN_LINKS.map((item) => (
                  <li key={`${item.href}-${item.label}`}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex min-h-10 items-center justify-between rounded-lg px-3 text-sm transition-colors",
                        isActive(item.href)
                          ? "bg-[color-mix(in_srgb,var(--theme-accent-primary)_20%,transparent)] text-platinum-white"
                          : "text-muted-foreground hover:bg-white/6 hover:text-platinum-white"
                      )}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-border/60 pt-4">
                <MotionSettings />
              </div>
            </div>

            <div className="grid gap-2 border-t border-border p-4">
              <Button asChild variant="outline" className="w-full">
                <Link href={ACTION_NAV_LINKS.login.href} onClick={() => setOpen(false)}>
                  {ACTION_NAV_LINKS.login.label}
                </Link>
              </Button>
              <Button asChild variant="cinematic" className="w-full">
                <Link href={ACTION_NAV_LINKS.register.href} onClick={() => setOpen(false)}>
                  {ACTION_NAV_LINKS.register.label}
                </Link>
              </Button>
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
