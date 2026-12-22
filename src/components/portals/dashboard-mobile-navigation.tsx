"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Shield, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { PortalThemeConfig } from "@/config/portals";
import { PortalIcon } from "./portal-icon";
import { cn } from "@/lib/utils";

export function DashboardMobileNavigation({
  portal,
  open,
  onClose,
}: {
  portal: PortalThemeConfig;
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${portal.name} menu`}
          className="fixed inset-0 z-50 lg:hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-cosmic-black/80 backdrop-blur-sm"
          />
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 flex h-full w-full max-w-xs flex-col border-r border-border bg-midnight-navy text-platinum-white shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <div className="flex items-center gap-2.5">
                <Shield className="h-4 w-4" style={{ color: portal.accentPrimary }} />
                <span className="font-heading text-sm font-semibold">{portal.name}</span>
              </div>
              <button
                type="button"
                aria-label="Close portal menu"
                onClick={onClose}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-1 overflow-y-auto p-3">
              {portal.navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex min-h-11 items-center gap-2.5 rounded-lg px-3 font-heading text-xs font-medium",
                    idx === 0
                      ? "bg-white/10 text-platinum-white"
                      : "text-muted-foreground hover:bg-white/5 hover:text-platinum-white"
                  )}
                >
                  <PortalIcon iconKey={item.iconKey} className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
