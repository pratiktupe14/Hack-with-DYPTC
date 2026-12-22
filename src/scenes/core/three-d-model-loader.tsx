"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Mesh, type Group, type Material } from "three";

export interface ThreeDModelLoaderProps {
  modelPath: string;
  scale?: number;
  position?: [number, number, number];
  autoRotate?: boolean;
  /**
   * Set to true only if this instance mutates material properties per-mount.
   * When enabled, materials are cloned per instance and ONLY those cloned
   * materials are disposed on unmount. Shared cached geometries and textures
   * owned by Drei's useGLTF cache are never disposed here.
   */
  cloneMaterials?: boolean;
}

/**
 * Explicit cache eviction helper for callers that know no mounted instance
 * still references `modelPath`.
 */
export function releaseCachedGLTF(modelPath: string): void {
  useGLTF.clear(modelPath);
}

/**
 * Loads an approved local GLB/GLTF asset when explicitly supplied in
 * `src/config/assets.ts`.
 *
 * Resource ownership contract:
 * - `scene.clone(true)` shares BufferGeometries, Materials, and Textures with
 *   Drei's internal `useGLTF` cache.
 * - Unmounting a single instance therefore MUST NOT dispose shared geometries,
 *   materials, or textures still used by other instances or cached for reuse.
 * - If `cloneMaterials` is enabled, only the freshly cloned material wrappers
 *   created by this instance are disposed on unmount (textures remain shared).
 */
export function ThreeDModelLoader({
  modelPath,
  scale = 1,
  position = [0, 0, 0],
  autoRotate = true,
  cloneMaterials = false,
}: ThreeDModelLoaderProps) {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF(modelPath);

  const { clonedScene, ownedMaterials } = useMemo(() => {
    const clone = scene.clone(true);
    const createdMaterials: Material[] = [];

    if (cloneMaterials) {
      clone.traverse((obj) => {
        if (obj instanceof Mesh) {
          if (Array.isArray(obj.material)) {
            const next = obj.material.map((m) => m.clone());
            createdMaterials.push(...next);
            obj.material = next;
          } else if (obj.material) {
            const next = obj.material.clone();
            createdMaterials.push(next);
            obj.material = next;
          }
        }
      });
    }

    return { clonedScene: clone, ownedMaterials: createdMaterials };
  }, [scene, cloneMaterials]);

  useEffect(() => {
    return () => {
      // Dispose only material clones owned exclusively by this instance.
      // Shared geometries, base materials, and textures stay intact in Drei's cache.
      for (const mat of ownedMaterials) {
        mat.dispose();
      }
    };
  }, [ownedMaterials]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef} scale={scale} position={position}>
      <primitive object={clonedScene} />
    </group>
  );
}
