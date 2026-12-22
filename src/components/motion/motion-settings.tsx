"use client";

import { useState } from "react";
import { Check, SlidersHorizontal, Sparkles } from "lucide-react";
import { MOTION_MODE_META, type MotionMode } from "@/config/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const MODES: MotionMode[] = ["full", "balanced", "reduced"];

export interface MotionSettingsProps {
  variant?: "popover" | "panel";
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Accessible 3-mode motion preference selector persisted in localStorage.
 * Zero sound or background music controls.
 */
export function MotionSettings({
  variant = "popover",
  tone = "dark",
  className,
}: MotionSettingsProps) {
  const { mode, setMode, prefersOSReduced, hasUserOverride, resetToAuto } = useMotionMode();
  const [open, setOpen] = useState(false);

  if (variant === "panel") {
    return (
      <div className={cn("space-y-3", className)} data-testid="motion-settings-panel">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p
              className={cn(
                "font-heading text-sm font-semibold",
                tone === "light" ? "text-[#0F172A]" : "text-platinum-white"
              )}
            >
              Motion &amp; Animation Mode
            </p>
            <p
              className={cn(
                "text-xs",
                tone === "light" ? "text-[#64748B]" : "text-muted-foreground"
              )}
            >
              {prefersOSReduced && !hasUserOverride
                ? "Automatically matching your system reduced-motion setting."
                : "Saved locally in this browser. Zero audio or music."}
            </p>
          </div>
          {hasUserOverride ? (
            <button
              type="button"
              onClick={resetToAuto}
              className={cn(
                "cursor-pointer text-[11px] font-medium underline underline-offset-2",
                tone === "light" ? "text-[#1D4ED8]" : "text-metallic-gold"
              )}
            >
              Reset to Auto
            </button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {MODES.map((m) => {
            const active = mode === m;
            const meta = MOTION_MODE_META[m];
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                data-motion-option={m}
                onClick={() => setMode(m)}
                className={cn(
                  "flex cursor-pointer flex-col items-start gap-1 rounded-xl border p-3.5 text-left transition-colors",
                  tone === "light"
                    ? active
                      ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1E3A8A]"
                      : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1D4ED8]/45"
                    : active
                      ? "border-metallic-gold/70 bg-cosmic-purple/20 text-platinum-white"
                      : "border-border bg-surface-1/75 text-muted-foreground hover:border-platinum-white/30"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-heading text-xs font-semibold uppercase tracking-wide">
                    {meta.label}
                  </span>
                  {active ? (
                    <Check
                      className={cn(
                        "h-3.5 w-3.5",
                        tone === "light" ? "text-[#1D4ED8]" : "text-metallic-gold"
                      )}
                    />
                  ) : null}
                </div>
                <span className="text-[11px] leading-snug opacity-85">
                  {meta.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          data-testid="motion-settings-trigger"
          aria-label={`Motion settings: ${MOTION_MODE_META[mode].label}`}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors",
            tone === "light"
              ? "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#1D4ED8]/45 hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
              : "border-white/15 bg-surface-1/75 text-platinum-white/80 hover:border-metallic-gold/55 hover:text-metallic-gold",
            className
          )}
        >
          <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
          <span>Motion: {MOTION_MODE_META[mode].shortLabel}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className={cn(
          "w-72 p-2",
          tone === "light" && "border-[#E2E8F0] bg-white text-[#0F172A] shadow-lg"
        )}
      >
        <DropdownMenuLabel
          className={cn(
            "flex items-center gap-1.5 text-xs font-semibold",
            tone === "light" ? "text-[#0F172A]" : "text-platinum-white"
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-metallic-gold" aria-hidden="true" />
          Motion Preference
        </DropdownMenuLabel>
        <DropdownMenuSeparator className={tone === "light" ? "bg-[#E2E8F0]" : undefined} />
        <div className="space-y-1 pt-1">
          {MODES.map((m) => {
            const active = mode === m;
            const meta = MOTION_MODE_META[m];
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                data-motion-option={m}
                onClick={() => {
                  setMode(m);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors",
                  tone === "light"
                    ? active
                      ? "bg-[#EFF6FF] text-[#1E3A8A]"
                      : "text-[#334155] hover:bg-[#F8FAFC]"
                    : active
                      ? "bg-white/10 text-metallic-gold"
                      : "text-platinum-white/85 hover:bg-white/6"
                )}
              >
                <div className="min-w-0">
                  <p className="font-heading text-xs font-semibold">{meta.label}</p>
                  <p
                    className={cn(
                      "text-[11px] leading-snug",
                      tone === "light" ? "text-[#64748B]" : "text-muted-foreground"
                    )}
                  >
                    {meta.description}
                  </p>
                </div>
                {active ? <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" /> : null}
              </button>
            );
          })}
        </div>
        {hasUserOverride ? (
          <>
            <DropdownMenuSeparator className={tone === "light" ? "bg-[#E2E8F0]" : undefined} />
            <button
              type="button"
              onClick={() => {
                resetToAuto();
                setOpen(false);
              }}
              className={cn(
                "w-full cursor-pointer rounded-md px-2.5 py-1.5 text-center font-mono text-[10px] uppercase tracking-wider",
                tone === "light"
                  ? "text-[#1D4ED8] hover:bg-[#EFF6FF]"
                  : "text-muted-foreground hover:bg-white/6 hover:text-platinum-white"
              )}
            >
              Reset to System / Auto
            </button>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
