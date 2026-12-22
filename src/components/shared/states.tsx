import { AlertTriangle, Inbox, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LoadingState({
  title = "Initializing interface",
  description = "Preparing local frontend resources.",
  className,
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-border bg-surface-1/70 px-6 py-12 text-center",
        className
      )}
    >
      <Loader2 className="h-7 w-7 animate-spin text-[var(--theme-accent-tertiary)]" />
      <p className="mt-4 font-heading text-sm font-semibold text-platinum-white">
        {title}
      </p>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

export function EmptyState({
  title = "Nothing here yet",
  description = "Approved content or records will appear here once published.",
  actionLabel,
  onAction,
  className,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface-1/50 px-6 py-12 text-center",
        className
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-2">
        <Inbox className="h-5 w-5 text-muted-foreground" />
      </div>
      <p className="mt-4 font-heading text-base font-semibold text-platinum-white">
        {title}
      </p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      {actionLabel && onAction ? (
        <Button variant="outline" size="sm" onClick={onAction} className="mt-5">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

export function ErrorState({
  title = "Unable to load view",
  description = "An unexpected frontend error occurred. Please retry.",
  retryLabel = "Retry",
  onRetry,
  className,
}: {
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-red-500/35 bg-red-950/20 px-6 py-12 text-center",
        className
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10">
        <AlertTriangle className="h-5 w-5 text-red-400" />
      </div>
      <p className="mt-4 font-heading text-base font-semibold text-platinum-white">
        {title}
      </p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      {onRetry ? (
        <Button variant="secondary" size="sm" onClick={onRetry} className="mt-5">
          {retryLabel}
        </Button>
      ) : null}
    </div>
  );
}
