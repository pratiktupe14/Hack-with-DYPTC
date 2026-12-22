import type { PrizeTier, RegistrationStatus } from "@/types/event";

/**
 * Canonical event facts for Hack With DYPTC 2027 — Avengers Edition.
 * Unfinalized dates remain explicitly marked "TBA" and expected figures are
 * separated from actual registration counts.
 */
export const EVENT_CONFIG = {
  name: "Hack With DYPTC 2027",
  shortName: "HWD 2027",
  edition: "Avengers Edition",
  tagline: "AGENTS ASSEMBLE",
  theme: "Agentic Artificial Intelligence",
  level: "National Level",
  organizer: "E-Cell DYPTC",
  institution: "D. Y. Patil Technical Campus",
  venue: "Talsande, Kolhapur, Maharashtra, India",
  grandFinaleDateLabel: "19–20 February 2027",
  /**
   * Exact start/end timestamps are NOT yet officially approved.
   * Keep null until E-Cell DYPTC confirms the exact reporting/kickoff time so
   * the countdown never invents a target timestamp.
   */
  grandFinaleStartISO: null as string | null,
  grandFinaleEndISO: null as string | null,
  durationHours: 28,
  formats: {
    round1: "Online Preliminary",
    round2: "Offline Grand Finale",
  },
  dates: {
    registrationOpen: "TBA",
    registrationClose: "TBA",
    problemStatementRelease: "TBA",
    round1SubmissionDeadline: "TBA",
    shortlistAnnouncement: "TBA",
    grandFinale: "19–20 February 2027",
  },
  fees: {
    onlineLabel: "Proposed Free",
    onlineAmountINR: 0,
    offlineLabel: "Proposed ₹1,600 per shortlisted team",
    offlineAmountINR: 1600,
    teamSizeLabel: "Pending confirmation",
  },
  prizePool: {
    totalINR: 120000,
    status: "proposed" as const,
    label: "Proposed Cash Prize Pool",
    tiers: [
      {
        id: "first-prize",
        rankLabel: "1st Place",
        title: "First Prize",
        amountINR: 50000,
        status: "proposed",
        description: "Proposed grand champion award for the top Agentic AI solution.",
      },
      {
        id: "second-prize",
        rankLabel: "2nd Place",
        title: "Second Prize",
        amountINR: 35000,
        status: "proposed",
        description: "Proposed runner-up award recognizing exceptional engineering impact.",
      },
      {
        id: "third-prize",
        rankLabel: "3rd Place",
        title: "Third Prize",
        amountINR: 25000,
        status: "proposed",
        description: "Proposed third-place award for strong technical execution and autonomy.",
      },
      {
        id: "best-innovation",
        rankLabel: "Special Award",
        title: "Best Innovation",
        amountINR: 10000,
        status: "proposed",
        description: "Proposed special recognition for breakthrough originality.",
      },
    ] satisfies PrizeTier[],
  },
  /**
   * Expected planning targets — never presented as confirmed registrations.
   */
  expectedMetrics: {
    onlineTeams: "800+",
    onlineParticipants: "2,400+",
    offlineParticipants: "500",
    hours: "28",
    competitionRounds: "2",
    plannedMentors: "8",
    plannedJudges: "12",
    plannedStudentOrganizers: "50",
  },
  /**
   * Frontend-only status toggles for local development preview.
   * Defaults strictly to "coming_soon" / "revealing_soon".
   */
  registrationStatus: "coming_soon" as RegistrationStatus,
  problemStatementsStatus: "revealing_soon" as "revealing_soon" | "published",
  disclaimer:
    "Creative theme inspired by classic superhero sci-fi aesthetics. Hack With DYPTC 2027 is an independent student-organized event by E-Cell DYPTC and is not affiliated with, endorsed by, or sponsored by Marvel Entertainment or The Walt Disney Company.",
  contact: {
    emailLabel: "TBA (Official E-Cell DYPTC contact email pending confirmation)",
    phoneLabel: "TBA (Coordinator helpline pending publication)",
    campusAddress: "D. Y. Patil Technical Campus, Talsande, Kolhapur, Maharashtra 416112, India",
  },
} as const;
