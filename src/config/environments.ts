import type { CharacterThemeId } from "@/types/event";

export interface EnvironmentBackdropConfig {
  imagePath: string;
  alt: string;
  objectPosition?: string;
  mobileObjectPosition?: string;
  focal?: string;
  secondaryFocal?: string;
  lightingAngle?: string;
  washOpacity?: number;
  rimColor?: string;
}

const BASE = {
  homeCosmic: {
    imagePath: "/assets/images/environments/home-cosmic-nebula.jpg",
    alt: "Original cosmic purple, electric blue, and fiery gold nebula backdrop",
    objectPosition: "right center",
    mobileObjectPosition: "65% center",
  },
  finaleRift: {
    imagePath: "/assets/images/environments/finale-dual-rift.jpg",
    alt: "Original dual cosmic purple and molten orange-silver collision backdrop",
    objectPosition: "center center",
    mobileObjectPosition: "center center",
  },
  registerSkyline: {
    imagePath: "/assets/images/environments/register-cyber-skyline.jpg",
    alt: "Original midnight metropolitan skyline with crimson and electric blue rim lighting",
    objectPosition: "center bottom",
    mobileObjectPosition: "55% bottom",
  },
  missionsLab: {
    imagePath: "/assets/images/environments/missions-gold-lab.jpg",
    alt: "Original dark obsidian architectural chamber with gold and cyan volumetric beams",
    objectPosition: "right center",
    mobileObjectPosition: "70% center",
  },
  prizesHall: {
    imagePath: "/assets/images/environments/prizes-gold-hall.jpg",
    alt: "Original obsidian hall with volumetric metallic gold light beams",
    objectPosition: "center center",
    mobileObjectPosition: "center center",
  },
  scheduleStorm: {
    imagePath: "/assets/images/environments/schedule-storm-sky.jpg",
    alt: "Original midnight thunderstorm sky illuminated by electric blue lightning",
    objectPosition: "right center",
    mobileObjectPosition: "68% center",
  },
  commandDeck: {
    imagePath: "/assets/images/environments/command-cyan-deck.jpg",
    alt: "Original futuristic dark command deck illuminated by cyan and blue glass atrium",
    objectPosition: "right center",
    mobileObjectPosition: "65% center",
  },
  amberNebula: {
    imagePath: "/assets/images/environments/timeline-amber-nebula.jpg",
    alt: "Original amber, gold, and violet interstellar nebula backdrop",
    objectPosition: "right center",
    mobileObjectPosition: "62% center",
  },
  royalViolet: {
    imagePath: "/assets/images/environments/royal-violet-obsidian.jpg",
    alt: "Original dark obsidian landscape with royal violet and silver atmospheric mist",
    objectPosition: "right center",
    mobileObjectPosition: "64% center",
  },
  crimsonNoir: {
    imagePath: "/assets/images/environments/crimson-noir-horizon.jpg",
    alt: "Original dark rain-mist horizon with silver shadows and crimson volumetric flare",
    objectPosition: "right center",
    mobileObjectPosition: "65% center",
  },
} as const;

/**
 * Maps every character theme to an original, non-character widescreen
 * environment matte painting (`1344x756` JPEG, Next.js Image auto-AVIF/WebP)
 * with unique per-theme lighting angles, focal coordinates, and mobile crops.
 *
 * IMPORTANT: These are pure atmospheric ENVIRONMENT backdrops — NOT Marvel
 * character artwork. Character artwork/GLB assets remain tracked independently
 * as "missing" in `src/config/assets.ts` until approved assets are supplied.
 */
export const THEME_ENVIRONMENTS: Record<CharacterThemeId, EnvironmentBackdropConfig> = {
  "avengers-ensemble": {
    ...BASE.homeCosmic,
    focal: "82% 36%",
    secondaryFocal: "16% 78%",
    lightingAngle: "128deg",
    washOpacity: 0.30,
    rimColor: "#FFC96C",
  },
  "nick-fury": {
    ...BASE.commandDeck,
    focal: "78% 28%",
    secondaryFocal: "12% 84%",
    lightingAngle: "115deg",
    washOpacity: 0.24,
    rimColor: "#06B6D4",
  },
  "spider-man": {
    ...BASE.registerSkyline,
    focal: "76% 42%",
    secondaryFocal: "22% 76%",
    lightingAngle: "135deg",
    washOpacity: 0.34,
    rimColor: "#DC2626",
  },
  "iron-man": {
    ...BASE.missionsLab,
    focal: "80% 34%",
    secondaryFocal: "18% 82%",
    lightingAngle: "122deg",
    washOpacity: 0.32,
    rimColor: "#38BDF8",
  },
  vision: {
    ...BASE.royalViolet,
    focal: "84% 30%",
    secondaryFocal: "14% 72%",
    lightingAngle: "140deg",
    washOpacity: 0.30,
    rimColor: "#D946EF",
  },
  "doctor-strange": {
    ...BASE.amberNebula,
    focal: "78% 38%",
    secondaryFocal: "20% 80%",
    lightingAngle: "118deg",
    washOpacity: 0.34,
    rimColor: "#FFC96C",
  },
  thor: {
    ...BASE.scheduleStorm,
    focal: "82% 24%",
    secondaryFocal: "18% 76%",
    lightingAngle: "150deg",
    washOpacity: 0.34,
    rimColor: "#CBD5E1",
  },
  hulk: {
    ...BASE.prizesHall,
    focal: "50% 30%",
    secondaryFocal: "86% 78%",
    lightingAngle: "165deg",
    washOpacity: 0.26,
    rimColor: "#FFC96C",
  },
  "captain-america": {
    ...BASE.crimsonNoir,
    focal: "76% 32%",
    secondaryFocal: "18% 78%",
    lightingAngle: "132deg",
    washOpacity: 0.32,
    rimColor: "#2563EB",
  },
  "black-panther": {
    ...BASE.royalViolet,
    focal: "74% 40%",
    secondaryFocal: "24% 82%",
    lightingAngle: "110deg",
    washOpacity: 0.32,
    rimColor: "#A855F7",
  },
  rescue: {
    ...BASE.commandDeck,
    focal: "84% 34%",
    secondaryFocal: "14% 76%",
    lightingAngle: "142deg",
    washOpacity: 0.28,
    rimColor: "#FFC96C",
  },
  "professor-hulk": {
    ...BASE.commandDeck,
    focal: "72% 40%",
    secondaryFocal: "26% 80%",
    lightingAngle: "105deg",
    washOpacity: 0.24,
    rimColor: "#06B6D4",
  },
  "war-machine": {
    ...BASE.crimsonNoir,
    focal: "84% 28%",
    secondaryFocal: "12% 72%",
    lightingAngle: "155deg",
    washOpacity: 0.28,
    rimColor: "#DC2626",
  },
  falcon: {
    ...BASE.crimsonNoir,
    focal: "72% 24%",
    secondaryFocal: "24% 76%",
    lightingAngle: "125deg",
    washOpacity: 0.30,
    rimColor: "#CBD5E1",
  },
  hawkeye: {
    ...BASE.royalViolet,
    focal: "80% 46%",
    secondaryFocal: "12% 28%",
    lightingAngle: "160deg",
    washOpacity: 0.28,
    rimColor: "#CBD5E1",
  },
  "thanos-doom": {
    ...BASE.finaleRift,
    focal: "22% 44%",
    secondaryFocal: "78% 44%",
    lightingAngle: "90deg",
    washOpacity: 0.36,
    rimColor: "#FFC96C",
  },
  "avengers-victory": {
    ...BASE.prizesHall,
    focal: "78% 28%",
    secondaryFocal: "20% 78%",
    lightingAngle: "130deg",
    washOpacity: 0.30,
    rimColor: "#2563EB",
  },
  shuri: {
    ...BASE.commandDeck,
    focal: "80% 44%",
    secondaryFocal: "18% 26%",
    lightingAngle: "148deg",
    washOpacity: 0.30,
    rimColor: "#7851D7",
  },
  "star-lord": {
    ...BASE.amberNebula,
    focal: "84% 30%",
    secondaryFocal: "14% 70%",
    lightingAngle: "138deg",
    washOpacity: 0.32,
    rimColor: "#FF8C32",
  },
  "rocket-raccoon": {
    ...BASE.missionsLab,
    focal: "74% 46%",
    secondaryFocal: "22% 28%",
    lightingAngle: "144deg",
    washOpacity: 0.28,
    rimColor: "#FF8C32",
  },
  "scarlet-witch": {
    ...BASE.crimsonNoir,
    focal: "78% 40%",
    secondaryFocal: "22% 68%",
    lightingAngle: "112deg",
    washOpacity: 0.34,
    rimColor: "#F472B6",
  },
  "vision-faq": {
    ...BASE.homeCosmic,
    focal: "74% 30%",
    secondaryFocal: "20% 76%",
    lightingAngle: "146deg",
    washOpacity: 0.26,
    rimColor: "#FFC96C",
  },
  "black-widow": {
    ...BASE.crimsonNoir,
    focal: "80% 34%",
    secondaryFocal: "16% 84%",
    lightingAngle: "120deg",
    washOpacity: 0.28,
    rimColor: "#94A3B8",
  },
  "ant-man": {
    ...BASE.registerSkyline,
    focal: "80% 34%",
    secondaryFocal: "16% 72%",
    lightingAngle: "162deg",
    washOpacity: 0.32,
    rimColor: "#2563EB",
  },
  "doctor-strange-verify": {
    ...BASE.amberNebula,
    focal: "50% 36%",
    secondaryFocal: "82% 76%",
    lightingAngle: "126deg",
    washOpacity: 0.30,
    rimColor: "#FFC96C",
  },
  "legal-default": {
    ...BASE.commandDeck,
    focal: "82% 22%",
    secondaryFocal: "14% 88%",
    lightingAngle: "135deg",
    washOpacity: 0.16,
    rimColor: "#94A3B8",
  },
};
