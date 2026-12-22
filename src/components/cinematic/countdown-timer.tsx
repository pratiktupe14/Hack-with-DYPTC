"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { cn } from "@/lib/utils";

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  elapsed: boolean;
}

function computeRemaining(targetMs: number, nowMs: number): TimeParts {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, elapsed: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    elapsed: false,
  };
}

export interface CountdownTimerProps {
  /**
   * Approved ISO timestamp for the Grand Finale start.
   * Defaults to EVENT_CONFIG.grandFinaleStartISO (currently null until E-Cell
   * DYPTC approves the exact start time). Never invents a countdown target.
   */
  targetISO?: string | null;
  label?: string;
  className?: string;
}

export function CountdownTimer({
  targetISO = EVENT_CONFIG.grandFinaleStartISO,
  label = "Grand Finale Window",
  className,
}: CountdownTimerProps) {
  const [parts, setParts] = useState<TimeParts | null>(null);
  const hasValidTarget = Boolean(targetISO && !Number.isNaN(Date.parse(targetISO)));

  useEffect(() => {
    if (!targetISO || Number.isNaN(Date.parse(targetISO))) return;
    const targetMs = Date.parse(targetISO);

    const update = () => setParts(computeRemaining(targetMs, Date.now()));
    const rafId = window.requestAnimationFrame(update);
    const interval = window.setInterval(update, 1000);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(interval);
    };
  }, [targetISO]);

  if (!hasValidTarget) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-metallic-gold/30 bg-surface-1/80 p-5 backdrop-blur-md sm:p-6",
          className
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--theme-accent-primary), var(--theme-accent-tertiary), var(--theme-accent-secondary), transparent)",
          }}
        />
        <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div className="min-w-0 space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-metallic-gold">
              {label}
            </p>
            <p className="font-display text-xl font-bold tracking-tight text-metallic sm:text-2xl md:whitespace-nowrap lg:text-3xl">
              {EVENT_CONFIG.grandFinaleDateLabel}
            </p>
            <p className="text-xs text-muted-foreground">
              Exact kickoff timestamp is pending official confirmation (TBA). Live countdown activates once approved.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-2.5 md:justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-0/80 px-3 py-2 font-mono text-xs text-platinum-white">
              <CalendarDays className="h-3.5 w-3.5 text-metallic-gold" aria-hidden="true" />
              {EVENT_CONFIG.grandFinaleDateLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-0/80 px-3 py-2 font-mono text-xs text-platinum-white">
              <Clock className="h-3.5 w-3.5 text-fire-orange" aria-hidden="true" />
              {EVENT_CONFIG.durationHours} Hours · Start TBA
            </span>
          </div>
        </div>
      </div>
    );
  }

  const units = [
    { key: "days", label: "Days", value: parts?.days ?? null },
    { key: "hours", label: "Hours", value: parts?.hours ?? null },
    { key: "minutes", label: "Minutes", value: parts?.minutes ?? null },
    { key: "seconds", label: "Seconds", value: parts?.seconds ?? null },
  ];

  return (
    <div
      aria-label={label}
      className={cn(
        "rounded-2xl border border-border bg-surface-1/75 p-4 backdrop-blur-md sm:p-5",
        className
      )}
    >
      <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--theme-accent-tertiary)]">
        {label}
      </p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {units.map((unit) => (
          <div
            key={unit.key}
            className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface-0/80 px-3 py-3"
          >
            <span className="font-display text-2xl font-bold tabular-nums text-platinum-white sm:text-3xl">
              {unit.value === null ? "--" : String(unit.value).padStart(2, "0")}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      {parts?.elapsed ? (
        <p className="mt-3 text-center font-mono text-xs text-metallic-gold">
          Event window reached or concluded.
        </p>
      ) : null}
    </div>
  );
}
