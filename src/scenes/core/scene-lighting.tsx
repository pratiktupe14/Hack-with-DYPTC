"use client";

export interface SceneLightingProps {
  primaryColor: string;
  secondaryColor: string;
  tertiaryColor: string;
}

export function SceneLighting({
  primaryColor,
  secondaryColor,
  tertiaryColor,
}: SceneLightingProps) {
  return (
    <>
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <directionalLight position={[4, 5, 4]} intensity={1.8} color={tertiaryColor} />
      <pointLight position={[-4, 2, 3]} intensity={18} distance={14} decay={2} color={primaryColor} />
      <pointLight position={[4, -2, -2]} intensity={14} distance={12} decay={2} color={secondaryColor} />
    </>
  );
}
