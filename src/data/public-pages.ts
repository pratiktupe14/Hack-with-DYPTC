import { EVENT_CONFIG } from "@/config/event";

/**
 * Approved truthful content configuration for Phase 05 public routes.
 * Zero unconfirmed sponsors, zero fake people, zero invented schedules/times,
 * zero unapproved binding policies, and zero unconfirmed partner track names.
 */

export const TECH_TRACK_CATEGORIES = [
  {
    id: "agentic-ai",
    title: "Agentic AI Systems",
    summary: "Autonomous planning, multi-step tool execution, memory coordination, and verifiable evaluation loops.",
  },
  {
    id: "voice-ai",
    title: "Voice AI Interfaces",
    summary: "Low-latency conversational agents and accessible speech-driven workflows where approved tracks emerge.",
  },
  {
    id: "identity",
    title: "Identity Management",
    summary: "Scoped permissions, agent identity boundaries, and delegated access policies for safe tool use.",
  },
  {
    id: "auth",
    title: "Authentication & Trust",
    summary: "Human-in-the-loop sign-off, secure session governance, and tamper-evident action logging.",
  },
  {
    id: "automation",
    title: "AI Automation",
    summary: "End-to-end operational workflows uniting structured inputs, reasoning pipelines, and API integrations.",
  },
  {
    id: "integration",
    title: "Technology Integration",
    summary: "Connecting agent runtimes cleanly with data stores, developer tooling, and enterprise interfaces.",
  },
] as const;

export const SCHEDULE_ITEMS = [
  { id: "d1-01", day: "day1", category: "Logistics", title: "Arrival", time: "TBA", note: "Participant reporting window pending confirmation." },
  { id: "d1-02", day: "day1", category: "Logistics", title: "Registration & Check-in", time: "TBA", note: "Team verification and participant kit handover." },
  { id: "d1-03", day: "day1", category: "Meals", title: "Breakfast", time: "TBA", note: "Planned morning refreshments." },
  { id: "d1-04", day: "day1", category: "Ceremony", title: "Inauguration", time: "TBA", note: "Opening ceremony and welcome remarks." },
  { id: "d1-05", day: "day1", category: "Technical", title: "Technical Briefing", time: "TBA", note: "Rules recap, evaluation rubric, and venue guidance." },
  { id: "d1-06", day: "day1", category: "Hacking", title: "Hackathon Commencement", time: "TBA", note: "28-hour Grand Finale sprint kickoff." },
  { id: "d1-07", day: "day1", category: "Hacking", title: "Development Sprint", time: "TBA", note: "Focused architecture and prototype build." },
  { id: "d1-08", day: "day1", category: "Mentorship", title: "Mentorship Checkpoint", time: "TBA", note: "Guided feedback with planned technical mentors." },
  { id: "d1-09", day: "day1", category: "Meals", title: "Meals & Refreshments", time: "TBA", note: "Scheduled lunch, snacks, and dinner intervals." },
  { id: "d1-10", day: "day1", category: "Community", title: "Cultural Activities", time: "TBA", note: "Optional community activities subject to campus approval." },
  { id: "d2-01", day: "day2", category: "Hacking", title: "Overnight Development", time: "TBA", note: "Final integration, testing, and demo preparation." },
  { id: "d2-02", day: "day2", category: "Evaluation", title: "Evaluation Rounds", time: "TBA", note: "Intermediate and technical jury review checkpoints." },
  { id: "d2-03", day: "day2", category: "Meals", title: "Breakfast & Refreshments", time: "TBA", note: "Planned Day 2 morning meals." },
  { id: "d2-04", day: "day2", category: "Hacking", title: "Project Submissions", time: "TBA", note: "Code freeze and final submission verification." },
  { id: "d2-05", day: "day2", category: "Evaluation", title: "Final Judging", time: "TBA", note: "Live demonstrations before the planned jury panel." },
  { id: "d2-06", day: "day2", category: "Ceremony", title: "Valedictory & Awards", time: "TBA", note: "Closing ceremony and prize announcement." },
  { id: "d2-07", day: "day2", category: "Logistics", title: "Departure", time: "TBA", note: "Planned return transit coordination." },
] as const;

export const SPONSOR_CATEGORIES = [
  "Title Sponsor",
  "Platinum Sponsor",
  "Gold Sponsor",
  "Silver Sponsor",
  "Bronze Sponsor",
  "Industry Problem Statement Partners",
  "Technology Partners",
  "Platform Partners",
  "Learning Partners",
  "Community Partners",
  "Cloud Partners",
  "Recruitment Partners",
  "Other Approved Partners",
] as const;

export const ORGANIZING_DEPARTMENTS = [
  { id: "faculty", name: "Faculty Coordinators", planned: "3–4 planned", note: "Faculty mentorship and institutional oversight." },
  { id: "core", name: "Core Organizing Committee", planned: "Planned", note: "Overall execution, scheduling, and approvals." },
  { id: "ecell", name: "E-Cell Leadership", planned: "Planned", note: "Event vision and entrepreneurship ecosystem alignment." },
  { id: "tech", name: "Technical Team", planned: "Planned", note: "Platform infrastructure, Wi-Fi, and technical operations." },
  { id: "ops", name: "Events & Operations", planned: "Planned", note: "Stage flow, room management, and logistics." },
  { id: "sponsorship", name: "Sponsorship Team", planned: "Planned", note: "Partner outreach and collaboration coordination." },
  { id: "marketing", name: "Marketing & Design", planned: "Planned", note: "Visual identity, branding, and outreach campaigns." },
  { id: "finance", name: "Finance", planned: "Planned", note: "Budget tracking and procurement records." },
  { id: "hospitality", name: "Hospitality", planned: "Planned", note: "Guest coordination, meals, and resting areas." },
  { id: "transport", name: "Transportation", planned: "Planned", note: "Planned college bus coordination from Vathar." },
  { id: "safety", name: "Safety & Security", planned: "Planned", note: "Campus safety guidelines and first-aid support desk." },
  { id: "docs", name: "Documentation", planned: "Planned", note: "Reports, notices, and event records." },
  { id: "volunteers", name: "Volunteers", planned: "Planned", note: "On-ground participant assistance across the 28-hour finale." },
] as const;

export const RULEBOOK_SECTIONS = [
  { id: "eligibility", title: "Eligibility", status: "Pending", summary: "Formal student eligibility criteria and identification requirements will be published prior to registration opening." },
  { id: "team-formation", title: "Team Formation", status: "Pending", summary: "Exact minimum and maximum team size remain pending confirmation by E-Cell DYPTC. Inter-college team policy will be clarified here." },
  { id: "registration", title: "Registration", status: "Draft", summary: "Online preliminary registration is proposed free. Offline Grand Finale carries a proposed ₹1,600 fee per shortlisted team. Dates are TBA." },
  { id: "online-round", title: "Online Preliminary Round", status: "Draft", summary: "Teams submit project proposals and presentation decks for remote evaluation and shortlisting." },
  { id: "offline-finale", title: "Offline Grand Finale", status: "Draft", summary: `Shortlisted teams participate in a 28-hour on-campus sprint on ${EVENT_CONFIG.grandFinaleDateLabel} at ${EVENT_CONFIG.institution}.` },
  { id: "submissions", title: "Submission Requirements", status: "Pending", summary: "Final repository, presentation, and live demonstration rules will accompany the official problem statement release." },
  { id: "ai-tools", title: "AI Tool Usage", status: "Pending", summary: "Permitted AI coding tools, LLM APIs, and transparency disclosure policies are pending finalization by the organizing committee." },
  { id: "originality", title: "Originality", status: "Draft", summary: "Teams are expected to build original hackathon work; exact baseline commit and pre-existing library rules remain pending confirmation." },
  { id: "code-of-conduct", title: "Code of Conduct", status: "Pending", summary: "Formal campus conduct standards and respectful collaboration guidelines will be published before check-in." },
  { id: "ip", title: "Intellectual Property", status: "Pending", summary: "IP ownership terms for general and partner-linked problem statements are awaiting institutional approval." },
  { id: "evaluation", title: "Evaluation Process", status: "Pending", summary: "Final scoring weights and tie-breaking procedures will be confirmed alongside the jury briefing." },
  { id: "disqualification", title: "Disqualification Procedures", status: "Pending", summary: "Clear escalation and review procedures for policy violations are under review by E-Cell DYPTC." },
  { id: "safety", title: "Safety Instructions", status: "Draft", summary: "Participants must follow campus security directions, designated resting area rules, and electrical safety guidelines." },
] as const;

export const FULL_FAQ_ITEMS = [
  { id: "g1", cat: "General", q: "What is Hack With DYPTC 2027?", a: "Hack With DYPTC 2027 — Avengers Edition is a national-level Agentic Artificial Intelligence hackathon organized by E-Cell DYPTC at D. Y. Patil Technical Campus, Talsande, Kolhapur, Maharashtra." },
  { id: "g2", cat: "General", q: "Is this an official Marvel event?", a: "No. The Avengers-inspired aesthetic is strictly an independent student-event creative theme with zero Marvel Entertainment or Walt Disney Company affiliation." },
  { id: "r1", cat: "Registration", q: "When does registration open?", a: "Registration opening and closing dates are currently TBA. Check /register for official updates once announced." },
  { id: "t1", cat: "Team Formation", q: "What is the allowed team size?", a: "Exact team size rules are pending confirmation by E-Cell DYPTC." },
  { id: "p1", cat: "Problem Statements", q: "When will problem statements be released?", a: "Problem statement release dates are currently TBA. Ten proposed challenge domains are previewed on /missions." },
  { id: "o1", cat: "Online Round", q: "What happens in Round 1?", a: "Round 1 is an Online Preliminary involving proposal and PPT submission, evaluation, and shortlisting for the Grand Finale." },
  { id: "f1", cat: "Offline Grand Finale", q: "When and where is the Grand Finale?", a: "19–20 February 2027 (28 Hours) at D. Y. Patil Technical Campus, Talsande, Kolhapur, Maharashtra." },
  { id: "pay1", cat: "Payments", q: "What are the proposed fees?", a: "Online preliminary registration is proposed free. Shortlisted teams for the Offline Grand Finale have a proposed fee of ₹1,600 per team." },
  { id: "pr1", cat: "Prizes", q: "What is the proposed cash prize pool?", a: "Proposed cash prize pool of ₹1,20,000: First Prize ₹50,000, Second Prize ₹35,000, Third Prize ₹25,000, and Best Innovation ₹10,000. Non-cash perks are separate." },
  { id: "tr1", cat: "Transportation", q: "Is bus transportation planned?", a: "College bus pickup from Vathar is planned. Exact bus schedules, capacities, and contact numbers are TBA." },
  { id: "ac1", cat: "Accommodation", q: "Is hostel accommodation available?", a: "No. Hostel accommodation is not available. Designated resting areas with mattresses are planned inside the venue." },
  { id: "ru1", cat: "Rules", q: "Where can I review the official rules?", a: "Visit /rules. Draft guidelines are listed clearly with unapproved items marked Pending." },
  { id: "c1", cat: "Certificates", q: "How do I verify a certificate?", a: "Public certificate verification at /verify/[id] will activate once the backend verification ledger is integrated." },
] as const;

export const FAQ_CATEGORIES = [
  "All",
  "General",
  "Registration",
  "Team Formation",
  "Problem Statements",
  "Online Round",
  "Offline Grand Finale",
  "Payments",
  "Prizes",
  "Transportation",
  "Accommodation",
  "Rules",
  "Certificates",
] as const;

export const FULL_FACILITIES = [
  { id: "transport", title: "College Transportation", desc: "Planned college bus pickup from Vathar to campus (timings TBA).", iconKey: "bus" as const },
  { id: "meals", title: "Meals & Refreshments", desc: "Planned food and refreshments across the 28-hour finale.", iconKey: "utensils" as const },
  { id: "rest", title: "Designated Resting Areas with Mattresses", desc: "On-campus rest zones planned with mattresses for brief team breaks.", iconKey: "bed" as const },
  { id: "wifi", title: "Campus Wi-Fi", desc: "Planned wireless connectivity inside hacking halls.", iconKey: "wifi" as const },
  { id: "charging", title: "Charging Facilities", desc: "Planned power strips and charging points across team desks.", iconKey: "zap" as const },
  { id: "mentorship", title: "Mentorship", desc: "Planned checkpoints with 8 technical mentors.", iconKey: "cpu" as const },
  { id: "tech-assist", title: "Technical Assistance", desc: "Student technical team on standby for network and venue issues.", iconKey: "wrench" as const },
  { id: "first-aid", title: "First Aid", desc: "Planned on-campus basic first-aid desk during event hours.", iconKey: "heart-pulse" as const },
  { id: "security", title: "Security", desc: "Campus security coverage and entry verification protocols.", iconKey: "shield" as const },
  { id: "help-desk", title: "Help Desk", desc: "Central student organizer desk for participant queries.", iconKey: "headphones" as const },
  { id: "kits", title: "Participant Kits", desc: "Planned welcome kits for confirmed offline finalists.", iconKey: "package" as const },
];
