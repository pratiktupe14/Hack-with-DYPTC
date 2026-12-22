"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function ModelLoadingIndicator({
  label = "Initializing 3D environment",
  progress,
  className,
}: {
  label?: string;
  progress?: number;
  className?: string;
}) {
  const clamped =
    typeof progress === "number" ? Math.max(0, Math.min(100, Math.round(progress))) : null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-surface-0/75 px-5 py-6 text-center backdrop-blur-sm",
        className
      )}
    >
      <Loader2 className="h-6 w-6 animate-spin text-[var(--theme-accent-tertiary)]" />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-platinum-white/90">
        {label}
      </p>
      {clamped !== null ? (
        <div className="w-36 space-y-1">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[var(--theme-accent-primary)] transition-all duration-200"
              style={{ width: `${clamped}%` }}
            />
          </div>
          <p className="font-mono text-[10px] text-muted-foreground">{clamped}%</p>
        </div>
      ) : null}
    </div>
  );
}
