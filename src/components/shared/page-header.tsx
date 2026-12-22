import { Badge } from "@/components/ui/badge";
import { Container } from "./container";
import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  badgeText?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  badgeText,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative overflow-hidden border-b border-border bg-surface-1/60 pt-28 pb-12 sm:pt-32 sm:pb-16",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 0%, color-mix(in srgb, var(--theme-accent-primary) 24%, transparent), transparent 68%)",
        }}
      />
      <Container className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {eyebrow ? (
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--theme-accent-tertiary)]">
                {eyebrow}
              </span>
            ) : null}
            {badgeText ? <Badge variant="theme">{badgeText}</Badge> : null}
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-metallic-theme sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
      </Container>
    </header>
  );
}
