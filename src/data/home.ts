import { EVENT_CONFIG } from "@/config/event";

export interface TimelineStage {
  id: string;
  step: string;
  title: string;
  dateLabel: string;
  description: string;
  status: "tba" | "confirmed";
}

export interface TrackPreview {
  id: string;
  code: string;
  title: string;
  focus: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  iconKey:
    | "bus"
    | "utensils"
    | "bed"
    | "wifi"
    | "zap"
    | "cpu"
    | "heart-pulse"
    | "headphones"
    | "package";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ConfirmedSponsorEntry {
  id: string;
  name: string;
  tier: string;
  category: "In-kind Sponsor";
  benefit: string;
  website: string;
  isCashSponsor: boolean;
}

/**
 * Confirmed sponsors list — strictly verified collaborations only.
 * In-kind benefits are never mixed with financial sponsorships or cash prizes.
 */
export const CONFIRMED_SPONSORS: ConfirmedSponsorEntry[] = [
  {
    id: "sponsor-n8n",
    name: "n8n",
    tier: "In-kind Sponsor",
    category: "In-kind Sponsor",
    benefit: "One-month n8n Cloud Pro Subscription",
    website: "https://n8n.io",
    isCashSponsor: false,
  },
];

/**
 * Approved mentor & judge rosters. Intentionally empty until confirmed; UI
 * displays only planned counts (8 mentors, 12 judges) and never invents people.
 */
export const APPROVED_MENTORS: { id: string; name: string; role: string }[] = [];
export const APPROVED_JUDGES: { id: string; name: string; role: string }[] = [];

export const EXPECTED_STATS = [
  {
    id: "teams",
    value: 800,
    suffix: "+",
    label: "Expected Teams",
    tag: "Forecast",
    description: "Online preliminary participation target",
  },
  {
    id: "online-participants",
    value: 2400,
    suffix: "+",
    label: "Expected Online Participants",
    tag: "Forecast",
    description: "Projected national student turnout",
  },
  {
    id: "offline-participants",
    value: 500,
    suffix: "",
    label: "Expected Offline Participants",
    tag: "Forecast",
    description: "Shortlisted finalists on campus",
  },
  {
    id: "hours",
    value: 28,
    suffix: "",
    label: "Hours",
    tag: "Format",
    description: "Continuous Grand Finale build sprint",
  },
  {
    id: "rounds",
    value: 2,
    suffix: "",
    label: "Competition Rounds",
    tag: "Format",
    description: "Online Preliminary → Offline Finale",
  },
  {
    id: "mentors",
    value: 8,
    suffix: "",
    label: "Planned Mentors",
    tag: "Planned",
    description: "Technical mentors scheduled (TBA)",
  },
  {
    id: "judges",
    value: 12,
    suffix: "",
    label: "Planned Judges",
    tag: "Planned",
    description: "Evaluation jury members planned (TBA)",
  },
] as const;

export const MISSION_PILLARS = [
  {
    title: "Autonomous AI Agents",
    description:
      "Design goal-driven systems that plan, call tools, coordinate workflows, and adapt reliably beyond static prompts.",
    iconKey: "bot" as const,
  },
  {
    title: "Industry-Focused Innovation",
    description:
      "Bridge academic fundamentals and practical engineering challenges designed for real deployment environments.",
    iconKey: "briefcase" as const,
  },
  {
    title: "Student Entrepreneurship",
    description:
      "Organized by E-Cell DYPTC to cultivate founder thinking, product clarity, and prototype-to-venture momentum.",
    iconKey: "rocket" as const,
  },
  {
    title: "Technical Mentorship",
    description:
      "Guided checkpoints with a planned panel of 8 technical mentors supporting architecture, evaluation, and demos.",
    iconKey: "compass" as const,
  },
] as const;

export const COMPETITION_ROUNDS = [
  {
    id: "round-01",
    badge: "Round 01",
    title: "Online Preliminary",
    subtitle: "Remote Qualification Stage",
    accent: "var(--theme-accent-primary)",
    meta: "Proposed free registration",
    highlights: [
      "Proposed free registration",
      "Team formation (exact size pending confirmation)",
      "Problem statement selection once released",
      "Project proposal and PPT submission",
      "Online evaluation by review panel",
      "Shortlisting for the campus finale",
    ],
  },
  {
    id: "round-02",
    badge: "Round 02",
    title: "Offline Grand Finale",
    subtitle: `${EVENT_CONFIG.grandFinaleDateLabel} · ${EVENT_CONFIG.durationHours} Hours`,
    accent: "var(--theme-accent-secondary)",
    meta: "Proposed ₹1,600 per shortlisted team",
    highlights: [
      `On-campus finale on ${EVENT_CONFIG.grandFinaleDateLabel}`,
      "28-hour Agentic AI build marathon",
      "Shortlisted teams only",
      "Proposed registration fee of ₹1,600 per team",
      "Technical mentorship & structured checkpoints",
      "Jury evaluation and final live demonstrations",
    ],
  },
] as const;

export const TRACK_PREVIEWS: TrackPreview[] = [
  {
    id: "multi-agent",
    code: "TRK-01",
    title: "Multi-Agent Orchestration",
    focus: "Coordinated planning, tool use, delegation, and verifiable task execution across specialized agents.",
  },
  {
    id: "enterprise-automation",
    code: "TRK-02",
    title: "Workflow & Domain Automation",
    focus: "Autonomous pipelines for cybersecurity, fintech, healthcare, logistics, and campus-scale systems.",
  },
  {
    id: "human-agent",
    code: "TRK-03",
    title: "Human-in-the-Loop & Safety",
    focus: "Guardrails, observability, auditability, evaluation harnesses, and safe decision approval flows.",
  },
  {
    id: "voice-identity",
    code: "TRK-04",
    title: "Applied Interfaces & Tooling",
    focus: "Multimodal interfaces, voice workflows, and identity layers for next-generation agent applications.",
  },
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: "registration",
    step: "01",
    title: "Registration",
    dateLabel: EVENT_CONFIG.dates.registrationOpen,
    description: "Team sign-ups for the Online Preliminary round (proposed free).",
    status: "tba",
  },
  {
    id: "ps-release",
    step: "02",
    title: "Problem Statement Release",
    dateLabel: EVENT_CONFIG.dates.problemStatementRelease,
    description: "Official challenge tracks and mission briefs published for participants.",
    status: "tba",
  },
  {
    id: "submission",
    step: "03",
    title: "Online Submission",
    dateLabel: EVENT_CONFIG.dates.round1SubmissionDeadline,
    description: "Teams submit project proposal and PPT documentation for Round 01.",
    status: "tba",
  },
  {
    id: "evaluation",
    step: "04",
    title: "Evaluation",
    dateLabel: "TBA",
    description: "Review of submitted concepts against innovation, feasibility, and agentic depth.",
    status: "tba",
  },
  {
    id: "shortlisting",
    step: "05",
    title: "Shortlisting",
    dateLabel: EVENT_CONFIG.dates.shortlistAnnouncement,
    description: "Top teams invited to advance to the offline campus Grand Finale.",
    status: "tba",
  },
  {
    id: "confirmation",
    step: "06",
    title: "Participation Confirmation",
    dateLabel: "TBA",
    description: "Shortlisted teams confirm campus attendance (proposed fee ₹1,600 per team).",
    status: "tba",
  },
  {
    id: "grand-finale",
    step: "07",
    title: "Grand Finale",
    dateLabel: EVENT_CONFIG.grandFinaleDateLabel,
    description: "28-hour offline Agentic AI hackathon at D. Y. Patil Technical Campus, Talsande.",
    status: "confirmed",
  },
  {
    id: "results",
    step: "08",
    title: "Results",
    dateLabel: "TBA",
    description: "Final jury verdicts, awards ceremony, and closing presentations.",
    status: "tba",
  },
];

export const PLANNED_FACILITIES: FacilityItem[] = [
  {
    id: "transport",
    title: "Transportation",
    description: "Planned college bus connectivity from Vathar to the Talsande campus.",
    iconKey: "bus",
  },
  {
    id: "food",
    title: "Food & Refreshments",
    description: "Scheduled meals and refreshments planned across the 28-hour sprint.",
    iconKey: "utensils",
  },
  {
    id: "rest",
    title: "Designated Resting Areas",
    description: "On-campus rest zones planned for brief team recharge intervals.",
    iconKey: "bed",
  },
  {
    id: "wifi",
    title: "Campus Wi-Fi",
    description: "Shared wireless network access arranged inside hacking venues.",
    iconKey: "wifi",
  },
  {
    id: "charging",
    title: "Charging Facilities",
    description: "Power distribution points planned across team workspaces.",
    iconKey: "zap",
  },
  {
    id: "mentorship",
    title: "Technical Mentorship",
    description: "Planned access to 8 technical mentors during build checkpoints.",
    iconKey: "cpu",
  },
  {
    id: "first-aid",
    title: "First Aid",
    description: "Basic first-aid support desk planned on campus during event hours.",
    iconKey: "heart-pulse",
  },
  {
    id: "help-desk",
    title: "Help Desk",
    description: "Dedicated student organizer desk for logistics and team assistance.",
    iconKey: "headphones",
  },
  {
    id: "kits",
    title: "Participant Kits",
    description: "Event kits planned for confirmed offline Grand Finale participants.",
    iconKey: "package",
  },
];

export const CAREER_OPPORTUNITIES = [
  {
    title: "Industry Networking",
    description: "Connect with practitioners, technologists, and visiting evaluators during the finale.",
  },
  {
    title: "Startup Interaction",
    description: "Share prototypes and technical architecture directly with founder and ecosystem guests.",
  },
  {
    title: "Technical Mentorship",
    description: "Receive constructive engineering critique from the planned mentorship panel.",
  },
  {
    title: "Potential Career Opportunities",
    description: "Visibility for strong builders where participating partners choose to engage (not guaranteed).",
  },
  {
    title: "Potential Startup Incubation",
    description: "Promising teams may explore future E-Cell DYPTC ecosystem pathways (not guaranteed).",
  },
] as const;

export const BEYOND_THE_CODE = [
  {
    id: "cultural-night",
    title: "Cultural & Networking Night",
    description: "Evening community session designed to connect builders across campuses.",
    iconKey: "music" as const,
  },
  {
    id: "bonfire",
    title: "Bonfire",
    description: "Proposed outdoor gathering during overnight campus hours.",
    iconKey: "flame" as const,
  },
  {
    id: "gaming-zone",
    title: "Gaming Zone",
    description: "Casual break-time lounge to reset between build sprints.",
    iconKey: "gamepad" as const,
  },
  {
    id: "prompt-battle",
    title: "AI Prompt Battle",
    description: "Lighthearted rapid-fire creative prompting mini-event.",
    iconKey: "sparkles" as const,
  },
  {
    id: "open-mic",
    title: "Open Mic",
    description: "Stage slot for music, stories, and spontaneous team performances.",
    iconKey: "mic" as const,
  },
  {
    id: "photo-booth",
    title: "Themed Photo Booth",
    description: "Sci-fi cosmic backdrop spot for team snapshots and event memories.",
    iconKey: "camera" as const,
  },
] as const;

export const HOME_FAQS: FaqItem[] = [
  {
    id: "faq-what",
    question: "What is Hack With DYPTC 2027?",
    answer:
      "Hack With DYPTC 2027 — Avengers Edition (AGENTS ASSEMBLE) is a national-level Agentic Artificial Intelligence hackathon organized by E-Cell DYPTC at D. Y. Patil Technical Campus, Talsande, Kolhapur, Maharashtra, India.",
  },
  {
    id: "faq-eligibility",
    question: "Who is eligible?",
    answer:
      "Detailed eligibility criteria and exact team size rules are currently pending final confirmation by E-Cell DYPTC and will be published on the Rules & Guidelines page before registrations open.",
  },
  {
    id: "faq-agentic-ai",
    question: "What is Agentic AI?",
    answer:
      "Agentic AI focuses on intelligent software systems capable of reasoning, planning multi-step actions, invoking external tools, collaborating with other agents, and executing autonomous workflows toward defined goals.",
  },
  {
    id: "faq-format",
    question: "What is the competition format?",
    answer:
      "The hackathon runs in two rounds: Round 01 is an Online Preliminary (team formation, problem selection, proposal/PPT submission, and shortlisting). Round 02 is a 28-hour Offline Grand Finale on campus for shortlisted teams.",
  },
  {
    id: "faq-fees",
    question: "What are the registration fees?",
    answer:
      "Round 01 (Online Preliminary) registration is proposed to be free. Round 02 (Offline Grand Finale) carries a proposed fee of ₹1,600 per shortlisted team. Final fee policies will be confirmed alongside official registration.",
  },
  {
    id: "faq-dates",
    question: "When is the Grand Finale?",
    answer:
      "The Offline Grand Finale is scheduled for 19–20 February 2027 (28 hours). Exact reporting/start timings and all Round 01 milestone dates are currently TBA.",
  },
  {
    id: "faq-shortlist",
    question: "How will shortlisted teams be notified?",
    answer:
      "Shortlisting notification channels and announcement dates are TBA. Updates will be published on the Shortlisted Teams page and through official E-Cell DYPTC communication channels once finalized.",
  },
  {
    id: "faq-facilities",
    question: "What facilities are planned?",
    answer:
      "Planned on-campus facilities include transportation from Vathar, food and refreshments, designated resting areas, campus Wi-Fi, charging facilities, technical mentorship, first aid, a help desk, and participant kits.",
  },
  {
    id: "faq-hostel",
    question: "Is hostel accommodation available?",
    answer:
      "No. Hostel accommodation is not available for participants. Designated resting areas are planned inside the venue for brief breaks during the 28-hour Grand Finale.",
  },
  {
    id: "faq-travel",
    question: "How can participants reach the campus?",
    answer:
      "The venue is D. Y. Patil Technical Campus, Talsande, Kolhapur, Maharashtra, India. College bus transportation from Vathar is planned; exact timings and pickup details will be announced closer to the finale.",
  },
];
