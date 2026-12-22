"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

export interface CinematicCameraProps {
  parallaxStrength?: number;
  enabled?: boolean;
}

/**
 * Applies smooth, bounded pointer parallax drift to the active scene camera.
 * Automatically inert when disabled (reduced motion / mobile).
 */
export function CinematicCamera({
  parallaxStrength = 0.32,
  enabled = true,
}: CinematicCameraProps) {
  const targetRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!enabled) return;
    const step = Math.min(delta * 3, 0.12);
    const tx = state.pointer.x * parallaxStrength * 1.1;
    const ty = state.pointer.y * parallaxStrength * 0.65;
    state.camera.position.x += (tx - state.camera.position.x) * step;
    state.camera.position.y += (ty - state.camera.position.y) * step;
    state.camera.lookAt(0, 0, 0);
  });

  return <group ref={targetRef} />;
}
