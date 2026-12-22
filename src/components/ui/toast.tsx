"use client";

import { useEffect } from "react";
import { AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useUIStore } from "@/stores/ui-store";
import { CINEMATIC_EASE } from "@/config/animations";
import { cn } from "@/lib/utils";

export function ToastViewport() {
  const activeToast = useUIStore((s) => s.activeToast);
  const dismissToast = useUIStore((s) => s.dismissToast);

  useEffect(() => {
    if (!activeToast) return;
    const timer = window.setTimeout(() => dismissToast(), 4500);
    return () => window.clearTimeout(timer);
  }, [activeToast, dismissToast]);

  const Icon =
    activeToast?.variant === "error"
      ? AlertCircle
      : activeToast?.variant === "warning"
        ? AlertTriangle
        : Info;

  const progressColor =
    activeToast?.variant === "error"
      ? "#EF4444"
      : activeToast?.variant === "warning"
        ? "#FF8C32"
        : "#FFC96C";

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-4 z-[60] flex max-w-sm flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {activeToast ? (
          <motion.div
            key={activeToast.id}
            role="status"
            initial={{ opacity: 0, x: 24, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 18, scale: 0.96 }}
            transition={{ duration: 0.24, ease: CINEMATIC_EASE }}
            className={cn(
              "pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-xl border bg-surface-2/95 p-4 text-platinum-white shadow-2xl shadow-black/50 backdrop-blur-md",
              activeToast.variant === "error"
                ? "border-red-500/50"
                : activeToast.variant === "warning"
                  ? "border-fire-orange/50"
                  : "border-cosmic-purple/50"
            )}
          >
            <Icon
              className={cn(
                "mt-0.5 h-4 w-4 shrink-0",
                activeToast.variant === "error"
                  ? "text-red-400"
                  : activeToast.variant === "warning"
                    ? "text-fire-orange"
                    : "text-metallic-gold"
              )}
            />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-heading text-sm font-semibold">{activeToast.title}</p>
              {activeToast.description ? (
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {activeToast.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={dismissToast}
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-white/10 hover:text-platinum-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            {/* Timed progress bar */}
            <span
              aria-hidden="true"
              className="animate-toast-progress absolute inset-x-0 bottom-0 h-[2px]"
              style={{ backgroundColor: progressColor }}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
