"use client";

import { ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

export interface ChartContainerProps {
  title: string;
  description?: string;
  caption?: string;
  height?: number;
  className?: string;
  children: React.ReactElement;
}

/**
 * Lightweight responsive Recharts container with accessible title and optional
 * summary caption. Always clearly marks demo datasets in consumer views.
 */
export function ChartContainer({
  title,
  description,
  caption,
  height = 240,
  className,
  children,
}: ChartContainerProps) {
  return (
    <figure className={cn("dashboard-panel rounded-xl p-5", className)}>
      <div className="mb-4 space-y-1">
        <h3 className="font-heading text-sm font-semibold text-platinum-white">
          {title}
        </h3>
        {description ? (
          <p className="text-xs text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div className="w-full min-w-0" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
      {caption ? (
        <figcaption className="mt-3 border-t border-border/60 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
