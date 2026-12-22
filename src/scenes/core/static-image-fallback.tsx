import Image from "next/image";
import type { CharacterAssetEntry, CharacterThemeConfig } from "@/types/event";
import { cn } from "@/lib/utils";

export interface StaticImageFallbackProps {
  theme: CharacterThemeConfig;
  assetEntry: CharacterAssetEntry;
  className?: string;
}

/**
 * Renders an approved WebP/AVIF character image when registered in
 * `src/config/assets.ts`. Renders nothing when missing (no SVG placeholder rings).
 */
export function StaticImageFallback({
  theme,
  assetEntry,
  className,
}: StaticImageFallbackProps) {
  if (!assetEntry.approvedFallbackImagePath) {
    return null;
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <Image
        src={assetEntry.approvedFallbackImagePath}
        alt={`${theme.characterName} artwork`}
        fill
        sizes="(max-width: 768px) 100vw, 60vw"
        className="object-cover"
        priority={theme.route === "/"}
      />
    </div>
  );
}
