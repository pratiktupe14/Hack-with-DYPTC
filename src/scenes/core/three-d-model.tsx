"use client";

import { CharacterScene, type CharacterSceneProps } from "./character-scene";

/**
 * Declarative facade alias for route-scoped 3D character/environment scenes.
 */
export function ThreeDModel(props: CharacterSceneProps) {
  return <CharacterScene {...props} />;
}
