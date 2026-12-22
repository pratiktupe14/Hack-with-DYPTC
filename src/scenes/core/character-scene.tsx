"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import type { CharacterAssetEntry, CharacterThemeConfig } from "@/types/event";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useWebGLSupport } from "@/hooks/use-webgl-support";
import { WebGLErrorBoundary } from "./webgl-error-boundary";
import { cn } from "@/lib/utils";

const DynamicCanvas = dynamic(() => import("./character-canvas-inner"), {
  ssr: false,
  loading: () => null,
});

export interface CharacterSceneProps {
  theme: CharacterThemeConfig;
  assetEntry: CharacterAssetEntry;
  layout?: "desktop-right" | "centered-dual" | "mobile-ambient" | "responsive-hero";
  showCaption?: boolean;
  forceFallback?: boolean;
  maxDpr?: number;
  className?: string;
}

/**
 * Seamless, borderless character media host.
 *
 * - When an approved GLB/GLTF model is supplied in `src/config/assets.ts`,
 *   mounts the transparent R3F canvas blended directly over the page backdrop.
 * - When an approved character image is supplied, renders full-bleed feathered
 *   artwork (`mask-composite: intersect`) with zero rectangular card chrome.
 * - When NO approved character asset exists (current state), renders NOTHING
 *   on public pages — eliminating empty boxes, cubes, and orbital rings.
 */
export function CharacterScene({
  theme,
  assetEntry,
  layout = "desktop-right",
  showCaption = false,
  forceFallback = false,
  maxDpr = 1.5,
  className,
}: CharacterSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  const hasApprovedModel = Boolean(assetEntry.approvedModelPath);
  const hasApprovedImage = Boolean(assetEntry.approvedFallbackImagePath);

  if (!hasApprovedModel && !hasApprovedImage) {
    if (!showCaption) return null;
    return (
      <div
        className={cn(
          "flex flex-col justify-center gap-2 rounded-xl border border-dashed border-border bg-surface-1/60 p-6 text-left",
          className
        )}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-metallic-gold">
          Asset Slot · {theme.characterName}
        </p>
        <p className="text-sm text-platinum-white">
          No approved character image or GLB model supplied yet (`status: {assetEntry.status}`).
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Empty placeholder boxes and generic 3D geometry are hidden on all public pages. See{" "}
          <span className="font-mono text-platinum-white/80">ASSET_VERIFICATION_REPORT.md</span>{" "}
          for required licensed files.
        </p>
      </div>
    );
  }

  const maskStyle: React.CSSProperties | undefined =
    layout === "responsive-hero"
      ? undefined
      : layout === "centered-dual"
        ? {
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, black 24%, black 92%, transparent 100%)",
            maskImage:
              "linear-gradient(to top, transparent 0%, black 24%, black 92%, transparent 100%)",
          }
        : layout === "mobile-ambient"
          ? {
              WebkitMaskImage:
                "linear-gradient(to top, transparent 0%, black 38%, black 85%, transparent 100%)",
              maskImage:
                "linear-gradient(to top, transparent 0%, black 38%, black 85%, transparent 100%)",
            }
          : {
              WebkitMaskImage:
                "linear-gradient(to left, black 58%, transparent 100%), linear-gradient(to top, black 72%, transparent 98%), linear-gradient(to bottom, black 82%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskImage:
                "linear-gradient(to left, black 58%, transparent 100%), linear-gradient(to top, black 72%, transparent 98%), linear-gradient(to bottom, black 82%, transparent 100%)",
              maskComposite: "intersect",
            };

  const imageLayer = hasApprovedImage ? (
    <div className={cn("relative h-full w-full", className)}>
      <Image
        src={assetEntry.approvedFallbackImagePath!}
        alt={`${theme.characterName} artwork`}
        fill
        priority={theme.route === "/" || layout === "desktop-right" || layout === "responsive-hero"}
        quality={85}
        sizes={layout === "centered-dual" ? "100vw" : "(max-width: 1024px) 100vw, 56vw"}
        className={cn(
          layout === "responsive-hero"
            ? "character-mask-responsive object-cover object-[50%_18%] opacity-38 lg:object-[52%_22%] lg:opacity-90"
            : layout === "centered-dual"
              ? "object-cover object-center opacity-85"
              : layout === "mobile-ambient"
                ? "object-cover object-[50%_20%] opacity-42"
                : "object-cover object-[52%_22%] opacity-90"
        )}
        style={maskStyle}
      />
    </div>
  ) : null;

  if (forceFallback || prefersReducedMotion || !webglSupported || !hasApprovedModel) {
    return imageLayer;
  }

  return (
    <div className={cn("relative h-full w-full", className)}>
      <WebGLErrorBoundary fallback={imageLayer}>
        <DynamicCanvas
          theme={theme}
          assetEntry={assetEntry}
          animate={!prefersReducedMotion}
          maxDpr={maxDpr}
        />
      </WebGLErrorBoundary>
    </div>
  );
}
