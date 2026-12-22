import { cn } from "@/lib/utils";

export function SkeletonLoader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-md bg-white/8", className)}
      {...props}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-6">
      <SkeletonLoader className="h-4 w-24" />
      <SkeletonLoader className="h-6 w-3/4" />
      <div className="space-y-2">
        <SkeletonLoader className="h-3.5 w-full" />
        <SkeletonLoader className="h-3.5 w-5/6" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-2 rounded-xl border border-border bg-card p-4">
      <SkeletonLoader className="h-9 w-full" />
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonLoader key={i} className="h-11 w-full bg-white/5" />
      ))}
    </div>
  );
}
