"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import type { CharacterAssetEntry, CharacterThemeConfig } from "@/types/event";
import { SceneLighting } from "./scene-lighting";
import { CinematicCamera } from "./cinematic-camera";
import { ThreeDModelLoader } from "./three-d-model-loader";

export interface CharacterCanvasInnerProps {
  theme: CharacterThemeConfig;
  assetEntry: CharacterAssetEntry;
  animate: boolean;
  maxDpr: number;
}

/**
 * Renders ONLY approved local GLB/GLTF character models.
 * Generic procedural cubes, octahedrons, icosahedrons, and orbital torus rings
 * have been removed per visual redesign requirements.
 */
export default function CharacterCanvasInner({
  theme,
  assetEntry,
  animate,
  maxDpr,
}: CharacterCanvasInnerProps) {
  if (!assetEntry.approvedModelPath) {
    return null;
  }

  return (
    <Canvas
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label={`${theme.characterName} 3D model`}
    >
      <SceneLighting
        primaryColor={theme.primaryColor}
        secondaryColor={theme.secondaryColor}
        tertiaryColor={theme.tertiaryColor}
      />
      <CinematicCamera
        parallaxStrength={assetEntry.animationConfig.parallaxStrength}
        enabled={animate}
      />
      <Suspense fallback={null}>
        <ThreeDModelLoader
          modelPath={assetEntry.approvedModelPath}
          autoRotate={animate}
        />
      </Suspense>
    </Canvas>
  );
}
