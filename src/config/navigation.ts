import type { NavLinkItem } from "@/types/event";

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Problem Statements", href: "/missions" },
  { label: "Tracks", href: "/tracks" },
  { label: "Timeline", href: "/timeline" },
  { label: "Schedule", href: "/schedule" },
  { label: "Prizes", href: "/prizes" },
  { label: "Sponsors", href: "/sponsors" },
];

/**
 * Exact More dropdown specification from the project brief.
 * "Mentors & Judges" links to /mentors with a companion link to /judges inside
 * the dropdown footer/sub-row so every public route stays reachable in 1 click.
 */
export const MORE_DROPDOWN_LINKS: NavLinkItem[] = [
  {
    label: "Rules & Guidelines",
    href: "/rules",
    description: "Code of conduct and competition rules",
  },
  {
    label: "Mentors & Judges",
    href: "/mentors",
    description: "Planned advisory & evaluation panels (/mentors, /judges)",
  },
  {
    label: "Judges Panel",
    href: "/judges",
    description: "Dedicated War Machine-themed judges page",
  },
  {
    label: "Organizing Team",
    href: "/team",
    description: "E-Cell DYPTC student crew",
  },
  {
    label: "Shortlisted Teams",
    href: "/shortlisted",
    description: "Round 2 selection announcements",
  },
  {
    label: "Grand Finale",
    href: "/finale",
    description: "19–20 February 2027 showdown",
  },
  {
    label: "Results",
    href: "/results",
    description: "Winners and awards ledger",
  },
  {
    label: "Career Opportunities",
    href: "/careers",
    description: "Ecosystem opportunities (pending)",
  },
  {
    label: "Transportation",
    href: "/travel",
    description: "Reaching Talsande, Kolhapur",
  },
  {
    label: "Facilities",
    href: "/facilities",
    description: "Venue amenities and logistics",
  },
  {
    label: "Gallery",
    href: "/gallery",
    description: "Visual archive and media slots",
  },
  {
    label: "FAQ",
    href: "/faq",
    description: "Frequently asked questions",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Help desk and inquiry channels",
  },
  {
    label: "Become a Sponsor",
    href: "/become-a-sponsor",
    description: "Partnership tiers and inquiry",
  },
];

export const ACTION_NAV_LINKS = {
  login: { label: "Team Login", href: "/login" },
  register: { label: "Registration", href: "/register" },
} as const;

export const PORTAL_LINKS: NavLinkItem[] = [
  { label: "Participant Dashboard", href: "/dashboard" },
  { label: "Admin Command", href: "/admin" },
  { label: "Judge Portal", href: "/judge" },
  { label: "Organizer Portal", href: "/organizer" },
  { label: "Volunteer Portal", href: "/volunteer" },
];

export const LEGAL_LINKS: NavLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Verify Certificate", href: "/verify/pending" },
];

export const DEV_PREVIEW_LINKS: NavLinkItem[] = [
  { label: "Design System Preview", href: "/preview/design-system" },
  { label: "Dashboard Shell Preview", href: "/preview/dashboard-shell" },
];

export const ALL_PUBLIC_ROUTES: string[] = [
  "/",
  "/about",
  "/missions",
  "/missions/[id]",
  "/tracks",
  "/timeline",
  "/schedule",
  "/prizes",
  "/sponsors",
  "/become-a-sponsor",
  "/mentors",
  "/judges",
  "/team",
  "/rules",
  "/shortlisted",
  "/finale",
  "/results",
  "/careers",
  "/travel",
  "/facilities",
  "/gallery",
  "/faq",
  "/contact",
  "/register",
  "/login",
  "/verify/[id]",
  "/privacy",
  "/terms",
  "/refund-policy",
];
