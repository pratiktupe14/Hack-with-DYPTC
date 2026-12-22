export interface ProposedDomainCard {
  id: string;
  number: string;
  slug: string;
  name: string;
  shortTagline: string;
  accentColor: string;
  iconKey:
    | "bot"
    | "shield"
    | "heart-pulse"
    | "landmark"
    | "sprout"
    | "building"
    | "truck"
    | "graduation-cap"
    | "globe"
    | "sparkles";
}

/**
 * Official proposed problem statement domain categories.
 * These are proposed categories ONLY — not published industry challenges.
 * Zero invented companies, difficulty ratings, datasets, or requirements.
 */
export const PROPOSED_DOMAINS: ProposedDomainCard[] = [
  {
    id: "agentic-ai",
    number: "01",
    slug: "agentic-ai-and-automation",
    name: "Agentic AI and Automation",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#38BDF8",
    iconKey: "bot",
  },
  {
    id: "cybersecurity",
    number: "02",
    slug: "cybersecurity",
    name: "Cybersecurity",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#DC2626",
    iconKey: "shield",
  },
  {
    id: "healthcare",
    number: "03",
    slug: "healthcare",
    name: "Healthcare",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#EC4899",
    iconKey: "heart-pulse",
  },
  {
    id: "fintech",
    number: "04",
    slug: "fintech",
    name: "FinTech",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#FFC96C",
    iconKey: "landmark",
  },
  {
    id: "agriculture",
    number: "05",
    slug: "agriculture",
    name: "Agriculture",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#FF8C32",
    iconKey: "sprout",
  },
  {
    id: "smart-cities",
    number: "06",
    slug: "smart-cities",
    name: "Smart Cities",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#2563EB",
    iconKey: "building",
  },
  {
    id: "logistics",
    number: "07",
    slug: "logistics-and-supply-chain",
    name: "Logistics and Supply Chain",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#A855F7",
    iconKey: "truck",
  },
  {
    id: "education",
    number: "08",
    slug: "education",
    name: "Education",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#06B6D4",
    iconKey: "graduation-cap",
  },
  {
    id: "sustainability",
    number: "09",
    slug: "sustainability",
    name: "Sustainability",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#7851D7",
    iconKey: "globe",
  },
  {
    id: "open-innovation",
    number: "10",
    slug: "open-innovation",
    name: "Open Innovation",
    shortTagline: "Proposed challenge category awaiting brief release",
    accentColor: "#F4F4F5",
    iconKey: "sparkles",
  },
];

export function isKnownDomainSlug(slug: string): boolean {
  return PROPOSED_DOMAINS.some((d) => d.slug === slug);
}
