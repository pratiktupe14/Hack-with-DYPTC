import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: React.ReactNode;
  accent?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  accent = "var(--portal-accent)",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "dashboard-panel relative overflow-hidden rounded-xl p-5",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-80"
        style={{ backgroundColor: accent }}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="font-display text-2xl font-bold tracking-tight text-platinum-white sm:text-3xl">
            {value}
          </p>
          {sublabel ? (
            <p className="text-xs text-muted-foreground">{sublabel}</p>
          ) : null}
        </div>
        {icon ? (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-0/70 text-platinum-white/85">
            {icon}
          </div>
        ) : null}
      </div>
    </div>
  );
}
