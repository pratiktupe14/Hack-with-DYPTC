import type { CharacterAssetEntry, CharacterThemeConfig } from "@/types/event";
import { cn } from "@/lib/utils";

export interface CharacterAssetFallbackProps {
  theme: CharacterThemeConfig;
  assetEntry: CharacterAssetEntry;
  reason?: "missing-model" | "webgl-unavailable" | "reduced-motion" | "mobile-lite";
  showStatusCaption?: boolean;
  className?: string;
}

/**
 * Diagnostic-only fallback component retained for `/preview/design-system`.
 * Public pages do not render empty placeholder containers.
 */
export function CharacterAssetFallback({
  theme,
  assetEntry,
  showStatusCaption = true,
  className,
}: CharacterAssetFallbackProps) {
  if (!showStatusCaption) return null;

  return (
    <div
      className={cn(
        "flex w-full flex-col justify-center gap-1.5 rounded-xl border border-dashed border-border bg-surface-1/60 px-5 py-6",
        className
      )}
    >
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-metallic-gold">
        {theme.characterName} · Asset Pending
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Approved model/image missing (status:{" "}
        <span className="font-mono uppercase text-platinum-white/85">
          {assetEntry.status}
        </span>
        ). Generic 3D cubes and placeholder boxes have been removed from all public routes.
      </p>
    </div>
  );
}
