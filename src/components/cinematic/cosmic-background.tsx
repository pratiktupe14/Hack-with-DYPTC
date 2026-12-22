import { cn } from "@/lib/utils";

export interface CosmicBackgroundProps {
  variant?: "cosmic" | "dual" | "subtle";
  className?: string;
}

export function CosmicBackground({
  variant = "cosmic",
  className,
}: CosmicBackgroundProps) {
  const gradient =
    variant === "dual"
      ? "radial-gradient(ellipse 65% 55% at 18% 25%, color-mix(in srgb, var(--theme-accent-primary) 28%, transparent) 0%, transparent 62%), radial-gradient(ellipse 60% 55% at 82% 30%, color-mix(in srgb, var(--theme-accent-secondary) 26%, transparent) 0%, transparent 62%), radial-gradient(ellipse 45% 40% at 50% 85%, color-mix(in srgb, var(--theme-accent-tertiary) 14%, transparent) 0%, transparent 60%)"
      : variant === "subtle"
        ? "radial-gradient(ellipse 60% 45% at 50% 0%, color-mix(in srgb, var(--theme-accent-primary) 18%, transparent) 0%, transparent 65%)"
        : "radial-gradient(ellipse 70% 55% at 50% 10%, color-mix(in srgb, var(--theme-accent-primary) 26%, transparent) 0%, transparent 62%), radial-gradient(ellipse 48% 44% at 82% 72%, color-mix(in srgb, var(--theme-accent-secondary) 18%, transparent) 0%, transparent 60%)";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-cosmic-black" />
      <div className="absolute inset-0" style={{ background: gradient }} />
      <div className="cosmic-grid-overlay absolute inset-0 opacity-45" />
    </div>
  );
}
