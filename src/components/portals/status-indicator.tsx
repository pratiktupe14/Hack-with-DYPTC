import { cn } from "@/lib/utils";

export type IndicatorTone = "neutral" | "active" | "pending" | "warning" | "offline";

const TONE_MAP: Record<IndicatorTone, { dot: string; text: string }> = {
  neutral: { dot: "bg-slate-400", text: "text-muted-foreground" },
  active: { dot: "bg-sky-400", text: "text-sky-200" },
  pending: { dot: "bg-metallic-gold", text: "text-metallic-gold" },
  warning: { dot: "bg-fire-orange", text: "text-orange-200" },
  offline: { dot: "bg-red-400", text: "text-red-200" },
};

export function StatusIndicator({
  label,
  tone = "neutral",
  className,
}: {
  label: string;
  tone?: IndicatorTone;
  className?: string;
}) {
  const styles = TONE_MAP[tone];
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-[11px]", styles.text, className)}>
      <span aria-hidden="true" className={cn("h-2 w-2 rounded-full", styles.dot)} />
      {label}
    </span>
  );
}
