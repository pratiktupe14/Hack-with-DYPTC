import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors",
  {
    variants: {
      variant: {
        default: "border-cosmic-purple/40 bg-cosmic-purple/15 text-platinum-white",
        gold: "border-metallic-gold/40 bg-metallic-gold/15 text-metallic-gold",
        blue: "border-electric-blue/45 bg-electric-blue/15 text-blue-200",
        orange: "border-fire-orange/45 bg-fire-orange/15 text-orange-200",
        crimson: "border-red-500/45 bg-red-500/15 text-red-200",
        neutral: "border-border bg-white/5 text-muted-foreground",
        theme:
          "border-[color-mix(in_srgb,var(--theme-accent-primary)_50%,transparent)] bg-[color-mix(in_srgb,var(--theme-accent-primary)_16%,transparent)] text-platinum-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
