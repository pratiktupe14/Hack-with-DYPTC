"use client";

import { AnimatedHeading, ScrollLineDraw } from "@/components/motion/scroll-primitives";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl space-y-3",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <ScrollReveal variant="fade-down" duration={0.48}>
          <div className={cn("space-y-1.5", align === "center" && "flex flex-col items-center")}>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--theme-accent-tertiary)]">
              {eyebrow}
            </p>
            <ScrollLineDraw
              origin={align === "center" ? "center" : "left"}
              className={cn("w-20", align === "center" && "w-28")}
            />
          </div>
        </ScrollReveal>
      ) : null}
      <AnimatedHeading>
        <h2 className="font-display text-2xl font-bold tracking-tight text-platinum-white sm:text-4xl">
          {title}
        </h2>
      </AnimatedHeading>
      {description ? (
        <ScrollReveal variant="fade-up" delay={0.1} duration={0.56}>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </ScrollReveal>
      ) : null}
    </div>
  );
}
