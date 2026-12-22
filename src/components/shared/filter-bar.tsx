"use client";

import { cn } from "@/lib/utils";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterBarProps {
  options: FilterOption[];
  activeValue: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}

export function FilterBar({
  options,
  activeValue,
  onChange,
  label = "Filter options",
  className,
}: FilterBarProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {options.map((opt) => {
        const isActive = opt.value === activeValue;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-metallic-gold",
              isActive
                ? "border-[var(--theme-accent-primary)] bg-[color-mix(in_srgb,var(--theme-accent-primary)_26%,#080a20)] text-platinum-white"
                : "border-border bg-surface-1/70 text-muted-foreground hover:border-platinum-white/25 hover:text-platinum-white"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
