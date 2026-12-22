import type { CharacterAssetEntry, CharacterThemeConfig, CharacterThemeId } from "@/types/event";
import { ASSET_REGISTRY } from "./assets";
import { CHARACTER_THEMES } from "./themes";

export interface ResolvedThemeBundle {
  theme: CharacterThemeConfig;
  assetEntry: CharacterAssetEntry;
  gradients: {
    heroRadial: string;
    cardAccent: string;
    divider: string;
  };
  typographyVariant: "display-epic" | "display-tactical" | "display-clean";
  animationPreset: "cosmic" | "tactical" | "kinetic" | "calm";
  mobileFallback: {
    disableParticles: boolean;
    preferStaticBackdrop: boolean;
    maxDpr: number;
  };
  dualCharacter: {
    enabled: boolean;
    primary: string;
    secondary?: string;
  };
}

const ROUTE_TO_THEME: Record<string, CharacterThemeId> = {
  "/": "avengers-ensemble",
  "/about": "nick-fury",
  "/register": "spider-man",
  "/missions": "iron-man",
  "/tracks": "vision",
  "/timeline": "doctor-strange",
  "/schedule": "thor",
  "/prizes": "hulk",
  "/rules": "captain-america",
  "/sponsors": "ant-man",
  "/become-a-sponsor": "rescue",
  "/mentors": "professor-hulk",
  "/judges": "war-machine",
  "/team": "falcon",
  "/shortlisted": "hawkeye",
  "/finale": "thanos-doom",
  "/results": "avengers-victory",
  "/careers": "shuri",
  "/travel": "star-lord",
  "/facilities": "rocket-raccoon",
  "/gallery": "scarlet-witch",
  "/faq": "vision-faq",
  "/contact": "black-widow",
  "/login": "ant-man",
  "/privacy": "legal-default",
  "/terms": "legal-default",
  "/refund-policy": "legal-default",
};

const PORTAL_PREFIXES = ["/dashboard", "/admin", "/judge", "/organizer", "/volunteer"];

export function isPortalRoute(pathname: string): boolean {
  return PORTAL_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function resolveThemeIdFromPath(pathname: string): CharacterThemeId {
  if (!pathname || pathname === "/") return "avengers-ensemble";
  if (ROUTE_TO_THEME[pathname]) return ROUTE_TO_THEME[pathname];
  if (pathname.startsWith("/missions/")) return "iron-man";
  if (pathname.startsWith("/verify/")) return "doctor-strange-verify";
  if (pathname.startsWith("/preview/registration")) return "spider-man";
  if (pathname.startsWith("/preview/missions")) return "iron-man";
  if (pathname.startsWith("/preview/dashboard")) return "nick-fury";
  return "avengers-ensemble";
}

function getTypographyVariant(
  id: CharacterThemeId
): ResolvedThemeBundle["typographyVariant"] {
  if (id === "legal-default" || id === "vision-faq") return "display-clean";
  if (
    id === "nick-fury" ||
    id === "war-machine" ||
    id === "black-widow" ||
    id === "hawkeye"
  ) {
    return "display-tactical";
  }
  return "display-epic";
}

function getAnimationPreset(
  id: CharacterThemeId
): ResolvedThemeBundle["animationPreset"] {
  if (id === "legal-default") return "calm";
  if (id === "nick-fury" || id === "war-machine" || id === "black-widow") {
    return "tactical";
  }
  if (id === "spider-man" || id === "thor" || id === "falcon" || id === "star-lord") {
    return "kinetic";
  }
  return "cosmic";
}

export function buildThemeBundle(themeId: CharacterThemeId): ResolvedThemeBundle {
  const theme = CHARACTER_THEMES[themeId];
  const assetEntry = ASSET_REGISTRY[themeId];

  const isDual = themeId === "thanos-doom";
  const heroRadial = isDual
    ? `radial-gradient(ellipse 65% 55% at 22% 28%, ${theme.primaryColor}40 0%, transparent 62%), radial-gradient(ellipse 60% 55% at 78% 35%, ${theme.secondaryColor}35 0%, transparent 62%), radial-gradient(ellipse 50% 45% at 50% 85%, ${theme.tertiaryColor}22 0%, transparent 60%)`
    : `radial-gradient(ellipse 70% 55% at 50% 10%, ${theme.primaryColor}33 0%, transparent 62%), radial-gradient(ellipse 45% 40% at 85% 75%, ${theme.secondaryColor}24 0%, transparent 60%)`;

  return {
    theme,
    assetEntry,
    gradients: {
      heroRadial,
      cardAccent: `linear-gradient(135deg, ${theme.primaryColor}22 0%, transparent 52%, ${theme.secondaryColor}18 100%)`,
      divider: `linear-gradient(90deg, transparent 0%, ${theme.primaryColor}66 30%, ${theme.tertiaryColor}88 50%, ${theme.secondaryColor}66 70%, transparent 100%)`,
    },
    typographyVariant: getTypographyVariant(themeId),
    animationPreset: getAnimationPreset(themeId),
    mobileFallback: {
      disableParticles: true,
      preferStaticBackdrop: themeId === "legal-default",
      maxDpr: 1.5,
    },
    dualCharacter: isDual
      ? { enabled: true, primary: "Thanos", secondary: "Doctor Doom" }
      : { enabled: false, primary: theme.characterName },
  };
}

export const ALL_CHARACTER_THEME_IDS: CharacterThemeId[] = Object.keys(
  CHARACTER_THEMES
) as CharacterThemeId[];

/** Count of distinct superhero/character themes excluding legal-default. */
export const CHARACTER_SPECIFIC_THEME_COUNT = ALL_CHARACTER_THEME_IDS.filter(
  (id) => id !== "legal-default"
).length;
