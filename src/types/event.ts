export type RegistrationStatus = "coming_soon" | "open" | "closed";

export type ApplicationStatus =
  | "Draft"
  | "Registered"
  | "Submitted"
  | "Under Review"
  | "Shortlisted"
  | "Waitlisted"
  | "Not Selected"
  | "Payment Pending"
  | "Confirmed"
  | "Checked In"
  | "Completed";

export type PortalRole =
  | "participant"
  | "admin"
  | "judge"
  | "organizer"
  | "volunteer";

export type CharacterThemeId =
  | "avengers-ensemble"
  | "nick-fury"
  | "spider-man"
  | "iron-man"
  | "vision"
  | "doctor-strange"
  | "thor"
  | "hulk"
  | "captain-america"
  | "black-panther"
  | "rescue"
  | "professor-hulk"
  | "war-machine"
  | "falcon"
  | "hawkeye"
  | "thanos-doom"
  | "avengers-victory"
  | "shuri"
  | "star-lord"
  | "rocket-raccoon"
  | "scarlet-witch"
  | "vision-faq"
  | "black-widow"
  | "ant-man"
  | "doctor-strange-verify"
  | "legal-default";

export interface CharacterThemeConfig {
  id: CharacterThemeId;
  route: string;
  characterName: string;
  title: string;
  primaryColor: string;
  secondaryColor: string;
  tertiaryColor: string;
  surfaceColor: string;
  glowColor: string;
  animationConcept: string;
  environmentPreset: "cosmic" | "command" | "city" | "armory" | "neural" | "portal" | "storm" | "arena" | "shield" | "vibranium" | "lab" | "tactical" | "hangar" | "range" | "showdown" | "victory" | "space" | "workshop" | "reality" | "intel" | "quantum";
}

export type AssetApprovalStatus = "missing" | "placeholder" | "approved";

export interface CharacterAssetEntry {
  id: CharacterThemeId;
  characterName: string;
  route: string;
  approvedModelPath: string | null;
  approvedFallbackImagePath: string | null;
  status: AssetApprovalStatus;
  themeColors: [string, string, string];
  animationConfig: {
    idleAnimation: string;
    scrollTransition: boolean;
    parallaxStrength: number;
    particles: boolean;
    portalEffect: boolean;
  };
  licensing: {
    source: string;
    license: string;
    verified: boolean;
    notes: string;
  };
}

export interface PrizeTier {
  id: string;
  rankLabel: string;
  title: string;
  amountINR: number;
  status: "proposed" | "confirmed";
  description: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}
