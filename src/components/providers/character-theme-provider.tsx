"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import type { CharacterThemeId } from "@/types/event";
import {
  buildThemeBundle,
  resolveThemeIdFromPath,
  type ResolvedThemeBundle,
} from "@/config/theme-resolver";

interface CharacterThemeContextValue extends ResolvedThemeBundle {
  themeId: CharacterThemeId;
  overrideThemeId: CharacterThemeId | null;
  setOverrideThemeId: (id: CharacterThemeId | null) => void;
}

const CharacterThemeContext = createContext<CharacterThemeContextValue | null>(null);

export function CharacterThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const [overrideThemeId, setOverrideThemeId] = useState<CharacterThemeId | null>(null);

  const routeThemeId = resolveThemeIdFromPath(pathname);
  const effectiveThemeId = overrideThemeId ?? routeThemeId;

  const bundle = useMemo(() => buildThemeBundle(effectiveThemeId), [effectiveThemeId]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--theme-accent-primary", bundle.theme.primaryColor);
    root.style.setProperty("--theme-accent-secondary", bundle.theme.secondaryColor);
    root.style.setProperty("--theme-accent-tertiary", bundle.theme.tertiaryColor);
    root.style.setProperty("--theme-surface", bundle.theme.surfaceColor);
    root.style.setProperty("--theme-glow", bundle.theme.glowColor);
    root.dataset.characterTheme = bundle.theme.id;
  }, [bundle]);

  const value = useMemo<CharacterThemeContextValue>(
    () => ({
      ...bundle,
      themeId: effectiveThemeId,
      overrideThemeId,
      setOverrideThemeId,
    }),
    [bundle, effectiveThemeId, overrideThemeId]
  );

  return (
    <CharacterThemeContext.Provider value={value}>
      {children}
    </CharacterThemeContext.Provider>
  );
}

export function useCharacterTheme(): CharacterThemeContextValue {
  const ctx = useContext(CharacterThemeContext);
  if (!ctx) {
    throw new Error("useCharacterTheme must be used inside CharacterThemeProvider");
  }
  return ctx;
}
