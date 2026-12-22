import type { ApplicationStatus } from "@/types/event";
import { cn } from "@/lib/utils";

const STATUS_STYLE_MAP: Record<ApplicationStatus, { classes: string; dot: string }> = {
  Draft: {
    classes: "border-slate-500/40 bg-slate-500/15 text-slate-200",
    dot: "bg-slate-400",
  },
  Registered: {
    classes: "border-electric-blue/45 bg-electric-blue/15 text-blue-200",
    dot: "bg-blue-400",
  },
  Submitted: {
    classes: "border-cosmic-purple/50 bg-cosmic-purple/18 text-purple-100",
    dot: "bg-purple-400",
  },
  "Under Review": {
    classes: "border-cyan-500/40 bg-cyan-500/12 text-cyan-200",
    dot: "bg-cyan-400",
  },
  Shortlisted: {
    classes: "border-metallic-gold/55 bg-metallic-gold/18 text-metallic-gold",
    dot: "bg-metallic-gold",
  },
  Waitlisted: {
    classes: "border-fire-orange/50 bg-fire-orange/15 text-orange-200",
    dot: "bg-fire-orange",
  },
  "Not Selected": {
    classes: "border-red-500/40 bg-red-500/12 text-red-200",
    dot: "bg-red-400",
  },
  "Payment Pending": {
    classes: "border-amber-500/50 bg-amber-500/15 text-amber-200",
    dot: "bg-amber-400",
  },
  Confirmed: {
    classes: "border-sky-400/50 bg-sky-500/15 text-sky-100",
    dot: "bg-sky-300",
  },
  "Checked In": {
    classes: "border-indigo-400/50 bg-indigo-500/18 text-indigo-100",
    dot: "bg-indigo-300",
  },
  Completed: {
    classes: "border-metallic-gold/60 bg-metallic-gold/20 text-metallic-gold",
    dot: "bg-metallic-gold",
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: ApplicationStatus;
  className?: string;
}) {
  const style = STATUS_STYLE_MAP[status];
  return (
    <span
      className={cn(
        "inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider",
        style.classes,
        className
      )}
    >
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
      {status}
    </span>
  );
}
