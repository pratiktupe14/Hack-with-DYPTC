import type { CharacterAssetEntry, CharacterThemeId } from "@/types/event";
import { CHARACTER_THEMES } from "./themes";

/**
 * Approved Asset Configuration Registry.
 *
 * No third-party copyrighted models or scraped artwork are referenced here.
 * Every entry starts explicitly marked "missing" until supplied, original, or
 * appropriately licensed GLB/GLTF models and WebP/AVIF artwork are added under
 * `public/assets/` and their license details are verified.
 */
function createPendingEntry(
  id: CharacterThemeId,
  idleAnimation: string,
  options?: { portalEffect?: boolean; parallaxStrength?: number }
): CharacterAssetEntry {
  const theme = CHARACTER_THEMES[id];
  return {
    id,
    characterName: theme.characterName,
    route: theme.route,
    approvedModelPath: null,
    approvedFallbackImagePath: null,
    status: "missing",
    themeColors: [theme.primaryColor, theme.secondaryColor, theme.tertiaryColor],
    animationConfig: {
      idleAnimation,
      scrollTransition: true,
      parallaxStrength: options?.parallaxStrength ?? 0.35,
      particles: true,
      portalEffect: options?.portalEffect ?? false,
    },
    licensing: {
      source: "Unassigned — awaiting supplied or licensed asset",
      license: "Pending verification",
      verified: false,
      notes: "Using full-bleed non-character environment matte painting until an approved character image or GLB model is supplied.",
    },
  };
}

export const ASSET_REGISTRY: Record<CharacterThemeId, CharacterAssetEntry> = {
  "avengers-ensemble": {
    ...createPendingEntry("avengers-ensemble", "dual-poster-parallax", {
      portalEffect: true,
      parallaxStrength: 0.45,
    }),
    approvedFallbackImagePath: "/assets/images/hero/endgame-hero.webp",
    status: "placeholder",
    licensing: {
      source: "User-supplied local assets: endgame-hero.webp (1349x1305) & infinity-war-hero.webp (1125x1285); originals preserved under public/assets/images/hero/source/",
      license: "Pending formal licensing verification (local design integration only)",
      verified: false,
      notes: "Local homepage hero dual composition. Formal copyright/licensing clearance required separately before any public deployment. No native 4K resolution claimed.",
    },
  },
  "nick-fury": createPendingEntry("nick-fury", "radar-sweep", { parallaxStrength: 0.25 }),
  "spider-man": {
    ...createPendingEntry("spider-man", "web-pendulum", { parallaxStrength: 0.4 }),
    approvedFallbackImagePath: "/assets/images/characters/spider-man-hero.webp",
    status: "placeholder",
    licensing: {
      source: "User-supplied local asset: spider-man-hero.webp (1968x1860 WebP derived from source/spider-man-source.jpg)",
      license: "Pending formal licensing verification (local design integration only)",
      verified: false,
      notes: "Local /register character hero artwork. Formal licensing clearance required before public deployment. No native 4K resolution claimed.",
    },
  },
  "iron-man": {
    ...createPendingEntry("iron-man", "arc-pulse", { parallaxStrength: 0 }),
    approvedFallbackImagePath: "/assets/images/characters/iron-man.webp",
    status: "placeholder",
    licensing: {
      source: "User-supplied HD image: iron-man.webp (1920x1080 WebP q=88 derived from source/iron-man-source.jpg, 249,982 B)",
      license: "Pending formal licensing verification (local design integration only)",
      verified: false,
      notes: "Full uncropped 16:9 Iron Man banner for /missions and /missions/[id]. Formal copyright/licensing clearance required prior to public deployment.",
    },
  },
  vision: createPendingEntry("vision", "neural-drift", { parallaxStrength: 0.3 }),
  "doctor-strange": createPendingEntry("doctor-strange", "mandala-rotate", {
    portalEffect: true,
    parallaxStrength: 0.38,
  }),
  thor: {
    ...createPendingEntry("thor", "storm-hover", { parallaxStrength: 0 }),
    approvedFallbackImagePath: "/assets/images/characters/thor.webp",
    status: "placeholder",
    licensing: {
      source: "User-supplied HD image: thor.webp (1920x1080 WebP q=88 derived from source/thor-source.jpg, 365,354 B)",
      license: "Pending formal licensing verification (local design integration only)",
      verified: false,
      notes: "Full uncropped 16:9 Thor banner for /schedule. Formal copyright/licensing clearance required prior to public deployment.",
    },
  },
  hulk: {
    ...createPendingEntry("hulk", "impact-float", { parallaxStrength: 0 }),
    approvedFallbackImagePath: "/assets/images/characters/hulk.webp",
    status: "placeholder",
    licensing: {
      source: "User-supplied HD image: hulk.webp (1920x1080 WebP, 176,506 B; original archived at source/hulk-source.webp)",
      license: "Pending formal licensing verification (local design integration only)",
      verified: false,
      notes: "Full uncropped 16:9 Hulk combination banner for /prizes. Formal copyright/licensing clearance required prior to public deployment.",
    },
  },
  "captain-america": {
    ...createPendingEntry("captain-america", "shield-spin", {
      parallaxStrength: 0.32,
    }),
    approvedFallbackImagePath: "/assets/images/characters/captain-america-hero.webp",
    status: "placeholder",
    licensing: {
      source: "User-supplied local asset: captain-america-hero.webp (2000x1125 WebP; original preserved in source/captain-america-source.webp)",
      license: "Pending formal licensing verification (local design integration only)",
      verified: false,
      notes: "Local /rules character hero artwork. Formal licensing clearance required before public deployment. No native 4K resolution claimed.",
    },
  },
  "black-panther": createPendingEntry("black-panther", "kinetic-ripple", {
    parallaxStrength: 0.3,
  }),
  rescue: createPendingEntry("rescue", "hud-hover", { parallaxStrength: 0.3 }),
  "professor-hulk": createPendingEntry("professor-hulk", "holo-helix", {
    parallaxStrength: 0.25,
  }),
  "war-machine": createPendingEntry("war-machine", "scanner-lock", { parallaxStrength: 0.25 }),
  falcon: createPendingEntry("falcon", "wing-flare", { parallaxStrength: 0.35 }),
  hawkeye: createPendingEntry("hawkeye", "reticle-track", { parallaxStrength: 0.28 }),
  "thanos-doom": {
    ...createPendingEntry("thanos-doom", "dual-cosmic-orbit", {
      portalEffect: true,
      parallaxStrength: 0,
    }),
    approvedFallbackImagePath: "/assets/images/characters/doctor-doom.webp",
    status: "placeholder",
    licensing: {
      source: "User-supplied HD image: doctor-doom.webp (1920x1080 WebP, 135,220 B; original archived at source/doctor-doom-source.webp). Thanos standalone artwork still pending.",
      license: "Pending formal licensing verification (local design integration only)",
      verified: false,
      notes: "Full uncropped 16:9 Doctor Doom combination banner for /finale alongside Thanos cosmic showdown theme. Formal copyright/licensing clearance required prior to public deployment.",
    },
  },
  "avengers-victory": createPendingEntry("avengers-victory", "trophy-rise", {
    portalEffect: true,
    parallaxStrength: 0.35,
  }),
  shuri: createPendingEntry("shuri", "lab-node-float", { parallaxStrength: 0.3 }),
  "star-lord": createPendingEntry("star-lord", "route-vector", { parallaxStrength: 0.38 }),
  "rocket-raccoon": createPendingEntry("rocket-raccoon", "gear-orbit", {
    parallaxStrength: 0.32,
  }),
  "scarlet-witch": createPendingEntry("scarlet-witch", "chaos-lattice", {
    portalEffect: true,
    parallaxStrength: 0.36,
  }),
  "vision-faq": createPendingEntry("vision-faq", "core-pulse", { parallaxStrength: 0.22 }),
  "black-widow": createPendingEntry("black-widow", "signal-grid", { parallaxStrength: 0.22 }),
  "ant-man": createPendingEntry("ant-man", "quantum-tunnel", {
    portalEffect: true,
    parallaxStrength: 0.4,
  }),
  "doctor-strange-verify": createPendingEntry("doctor-strange-verify", "seal-rotate", {
    portalEffect: true,
    parallaxStrength: 0.28,
  }),
  "legal-default": createPendingEntry("legal-default", "static-calm", { parallaxStrength: 0 }),
};
