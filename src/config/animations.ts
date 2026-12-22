import type { CharacterThemeId } from "@/types/event";

export type MotionMode = "full" | "balanced" | "reduced";

export const MOTION_STORAGE_KEY = "hwd-2027-motion-mode";
export const INTRO_SESSION_KEY = "hwd-2027-intro-seen";

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SNAPPY_EASE: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

export const MOTION_TIMINGS = {
  introMaxMs: 1850,
  pageTransitionMs: 420,
  pageTransitionSec: 0.42,
  microSec: 0.16,
  fastSec: 0.24,
  baseSec: 0.42,
  heroArtSec: 0.4,
  heroAmbientDelay: 0.2,
  heroEyebrowDelay: 0.35,
  heroTitleDelay: 0.5,
  heroSubtitleDelay: 0.75,
  heroDescDelay: 0.85,
  heroMetaDelay: 0.92,
  heroStatusDelay: 0.98,
  heroButtonsDelay: 1.05,
} as const;

export const MOTION_MODE_META: Record<
  MotionMode,
  { label: string; shortLabel: string; description: string }
> = {
  full: {
    label: "Full Cinematic",
    shortLabel: "Full",
    description: "Intro reveal, ambient character FX, subtle 3D card tilt, and smooth scroll.",
  },
  balanced: {
    label: "Balanced",
    shortLabel: "Balanced",
    description: "Smooth transitions and reduced ambient particles. Recommended for mobile.",
  },
  reduced: {
    label: "Reduced Motion",
    shortLabel: "Reduced",
    description: "Minimizes animations, disables intro, parallax, tilt, and ambient motion.",
  },
};

export type CharacterEffectFamily =
  | "iron-man"
  | "thor"
  | "hulk"
  | "doctor-doom"
  | "captain-america"
  | "spider-man"
  | "thanos"
  | "doctor-strange"
  | "black-panther"
  | "quantum"
  | "cosmic";

export const SCROLL_PRESETS = {
  viewportAmount: "some" as const,
  sectionDuration: 0.68,
  headingDuration: 0.78,
  cardDuration: 0.56,
  staggerStep: 0.085,
  desktopOffset: 34,
  mobileOffset: 18,
  cardInitialScale: 0.96,
} as const;

export interface CharacterEffectPreset {
  family: CharacterEffectFamily;
  primary: string;
  secondary: string;
  accent: string;
  particleColors: string[];
  desktopParticles: number;
  mobileParticles: number;
}

export const CHARACTER_EFFECT_PRESETS: Record<CharacterThemeId, CharacterEffectPreset> = {
  "avengers-ensemble": {
    family: "cosmic",
    primary: "#7851D7",
    secondary: "#FF8C32",
    accent: "#FFC96C",
    particleColors: ["#A78BFA", "#60A5FA", "#FF8C32", "#FFC96C"],
    desktopParticles: 10,
    mobileParticles: 4,
  },
  "avengers-victory": {
    family: "cosmic",
    primary: "#FFC96C",
    secondary: "#7851D7",
    accent: "#FF8C32",
    particleColors: ["#FFC96C", "#A78BFA", "#FF8C32"],
    desktopParticles: 8,
    mobileParticles: 3,
  },
  "iron-man": {
    family: "iron-man",
    primary: "#B91C1C",
    secondary: "#38BDF8",
    accent: "#FBBF24",
    particleColors: ["#38BDF8", "#FBBF24", "#EF4444"],
    desktopParticles: 8,
    mobileParticles: 3,
  },
  thor: {
    family: "thor",
    primary: "#00BFFF",
    secondary: "#7C3AED",
    accent: "#FBBF24",
    particleColors: ["#67E8F9", "#00BFFF", "#7C3AED", "#FBBF24"],
    desktopParticles: 8,
    mobileParticles: 3,
  },
  hulk: {
    family: "hulk",
    primary: "#22C55E",
    secondary: "#38BDF8",
    accent: "#84CC16",
    particleColors: ["#22C55E", "#84CC16", "#38BDF8"],
    desktopParticles: 7,
    mobileParticles: 3,
  },
  "thanos-doom": {
    family: "doctor-doom",
    primary: "#00FF88",
    secondary: "#7851D7",
    accent: "#D4AF37",
    particleColors: ["#00FF88", "#A855F7", "#D4AF37"],
    desktopParticles: 8,
    mobileParticles: 3,
  },
  "captain-america": {
    family: "captain-america",
    primary: "#2563EB",
    secondary: "#DC2626",
    accent: "#CBD5E1",
    particleColors: ["#3B82F6", "#EF4444", "#E2E8F0"],
    desktopParticles: 6,
    mobileParticles: 2,
  },
  "spider-man": {
    family: "spider-man",
    primary: "#DC2626",
    secondary: "#2563EB",
    accent: "#38BDF8",
    particleColors: ["#DC2626", "#2563EB", "#93C5FD"],
    desktopParticles: 6,
    mobileParticles: 3,
  },
  "doctor-strange": {
    family: "doctor-strange",
    primary: "#FF8C32",
    secondary: "#7851D7",
    accent: "#FFC96C",
    particleColors: ["#FF8C32", "#FFC96C", "#A78BFA"],
    desktopParticles: 8,
    mobileParticles: 3,
  },
  "doctor-strange-verify": {
    family: "doctor-strange",
    primary: "#FF8C32",
    secondary: "#2563EB",
    accent: "#FFC96C",
    particleColors: ["#FF8C32", "#FFC96C", "#60A5FA"],
    desktopParticles: 7,
    mobileParticles: 3,
  },
  "black-panther": {
    family: "black-panther",
    primary: "#7851D7",
    secondary: "#94A3B8",
    accent: "#C084FC",
    particleColors: ["#A855F7", "#C084FC", "#CBD5E1"],
    desktopParticles: 7,
    mobileParticles: 3,
  },
  "nick-fury": {
    family: "cosmic",
    primary: "#06B6D4",
    secondary: "#1D4ED8",
    accent: "#CBD5E1",
    particleColors: ["#22D3EE", "#3B82F6", "#CBD5E1"],
    desktopParticles: 5,
    mobileParticles: 2,
  },
  vision: {
    family: "cosmic",
    primary: "#A855F7",
    secondary: "#EC4899",
    accent: "#FFC96C",
    particleColors: ["#C084FC", "#F472B6", "#FFC96C"],
    desktopParticles: 6,
    mobileParticles: 2,
  },
  "vision-faq": {
    family: "cosmic",
    primary: "#A855F7",
    secondary: "#38BDF8",
    accent: "#FFC96C",
    particleColors: ["#C084FC", "#38BDF8", "#FFC96C"],
    desktopParticles: 5,
    mobileParticles: 2,
  },
  rescue: {
    family: "iron-man",
    primary: "#3B82F6",
    secondary: "#FFC96C",
    accent: "#E2E8F0",
    particleColors: ["#60A5FA", "#FFC96C", "#E2E8F0"],
    desktopParticles: 6,
    mobileParticles: 2,
  },
  "professor-hulk": {
    family: "hulk",
    primary: "#22C55E",
    secondary: "#3B82F6",
    accent: "#CBD5E1",
    particleColors: ["#4ADE80", "#60A5FA", "#CBD5E1"],
    desktopParticles: 5,
    mobileParticles: 2,
  },
  "war-machine": {
    family: "iron-man",
    primary: "#94A3B8",
    secondary: "#DC2626",
    accent: "#E2E8F0",
    particleColors: ["#CBD5E1", "#EF4444", "#94A3B8"],
    desktopParticles: 5,
    mobileParticles: 2,
  },
  falcon: {
    family: "captain-america",
    primary: "#DC2626",
    secondary: "#3B82F6",
    accent: "#E2E8F0",
    particleColors: ["#EF4444", "#60A5FA", "#E2E8F0"],
    desktopParticles: 5,
    mobileParticles: 2,
  },
  hawkeye: {
    family: "cosmic",
    primary: "#7851D7",
    secondary: "#2563EB",
    accent: "#CBD5E1",
    particleColors: ["#A78BFA", "#60A5FA", "#CBD5E1"],
    desktopParticles: 5,
    mobileParticles: 2,
  },
  shuri: {
    family: "black-panther",
    primary: "#06B6D4",
    secondary: "#7851D7",
    accent: "#FFC96C",
    particleColors: ["#22D3EE", "#A78BFA", "#FFC96C"],
    desktopParticles: 6,
    mobileParticles: 2,
  },
  "star-lord": {
    family: "cosmic",
    primary: "#FF8C32",
    secondary: "#2563EB",
    accent: "#FFC96C",
    particleColors: ["#FF8C32", "#60A5FA", "#FFC96C"],
    desktopParticles: 6,
    mobileParticles: 2,
  },
  "rocket-raccoon": {
    family: "cosmic",
    primary: "#FF8C32",
    secondary: "#60A5FA",
    accent: "#CBD5E1",
    particleColors: ["#FF8C32", "#93C5FD", "#E2E8F0"],
    desktopParticles: 5,
    mobileParticles: 2,
  },
  "scarlet-witch": {
    family: "doctor-strange",
    primary: "#DC2626",
    secondary: "#9333EA",
    accent: "#FB7185",
    particleColors: ["#EF4444", "#C084FC", "#FB7185"],
    desktopParticles: 7,
    mobileParticles: 3,
  },
  "black-widow": {
    family: "cosmic",
    primary: "#DC2626",
    secondary: "#38BDF8",
    accent: "#CBD5E1",
    particleColors: ["#EF4444", "#38BDF8", "#CBD5E1"],
    desktopParticles: 5,
    mobileParticles: 2,
  },
  "ant-man": {
    family: "quantum",
    primary: "#DC2626",
    secondary: "#CBD5E1",
    accent: "#38BDF8",
    particleColors: ["#EF4444", "#CBD5E1", "#38BDF8"],
    desktopParticles: 8,
    mobileParticles: 3,
  },
  "legal-default": {
    family: "cosmic",
    primary: "#7851D7",
    secondary: "#2563EB",
    accent: "#CBD5E1",
    particleColors: ["#A78BFA", "#60A5FA", "#CBD5E1"],
    desktopParticles: 4,
    mobileParticles: 2,
  },
};

const ALIAS_EFFECT_PRESETS: Record<string, CharacterEffectPreset> = {
  "doctor-doom": {
    family: "doctor-doom",
    primary: "#00FF88",
    secondary: "#064E3B",
    accent: "#D4AF37",
    particleColors: ["#00FF88", "#CBD5E1", "#D4AF37"],
    desktopParticles: 7,
    mobileParticles: 3,
  },
  thanos: {
    family: "thanos",
    primary: "#7851D7",
    secondary: "#FFC96C",
    accent: "#FF8C32",
    particleColors: ["#A855F7", "#FFC96C", "#7851D7"],
    desktopParticles: 8,
    mobileParticles: 3,
  },
};

export function getCharacterEffectPreset(themeId: string): CharacterEffectPreset {
  return (
    CHARACTER_EFFECT_PRESETS[themeId as CharacterThemeId] ??
    ALIAS_EFFECT_PRESETS[themeId] ??
    CHARACTER_EFFECT_PRESETS["avengers-ensemble"]
  );
}
