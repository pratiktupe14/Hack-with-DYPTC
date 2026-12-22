import type { ComponentType } from "react";
import {
  Award,
  Bell,
  CalendarDays,
  CheckSquare,
  CreditCard,
  Flame,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  QrCode,
  Rocket,
  Settings,
  Target,
  Upload,
  User,
  Users,
  FileText,
} from "lucide-react";

export interface ParticipantNavItem {
  label: string;
  href: string;
  group: "Command" | "Competition" | "Grand Finale" | "Account";
  icon: ComponentType<{ className?: string }>;
  keywords: string[];
}

export const PARTICIPANT_NAV_ITEMS: ParticipantNavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    group: "Command",
    icon: LayoutDashboard,
    keywords: ["home", "summary", "progress", "welcome"],
  },
  {
    label: "My Profile",
    href: "/dashboard/profile",
    group: "Command",
    icon: User,
    keywords: ["avatar", "bio", "college", "skills", "edit"],
  },
  {
    label: "Team Management",
    href: "/dashboard/team",
    group: "Command",
    icon: Users,
    keywords: ["invite", "members", "leader", "join", "create"],
  },
  {
    label: "Registration",
    href: "/dashboard/registration",
    group: "Command",
    icon: FileText,
    keywords: ["details", "summary", "print", "status"],
  },
  {
    label: "Problem Statements",
    href: "/dashboard/missions",
    group: "Competition",
    icon: Target,
    keywords: ["missions", "challenges", "bookmark", "select"],
  },
  {
    label: "Idea Submission",
    href: "/dashboard/submissions",
    group: "Competition",
    icon: Upload,
    keywords: ["round 1", "ppt", "draft", "proposal"],
  },
  {
    label: "Shortlisting",
    href: "/dashboard/shortlisting",
    group: "Competition",
    icon: CheckSquare,
    keywords: ["result", "selected", "waitlist"],
  },
  {
    label: "Payment",
    href: "/dashboard/payment",
    group: "Competition",
    icon: CreditCard,
    keywords: ["fee", "1600", "receipt", "refund", "invoice"],
  },
  {
    label: "Grand Finale",
    href: "/dashboard/finale",
    group: "Grand Finale",
    icon: Flame,
    keywords: ["thanos", "doom", "confirm", "venue", "checklist"],
  },
  {
    label: "Final Submission",
    href: "/dashboard/final-submission",
    group: "Grand Finale",
    icon: Rocket,
    keywords: ["round 2", "demo", "repo", "architecture", "lock"],
  },
  {
    label: "Mentorship",
    href: "/dashboard/mentorship",
    group: "Grand Finale",
    icon: MessageSquare,
    keywords: ["mentor", "slot", "feedback", "session"],
  },
  {
    label: "Schedule",
    href: "/dashboard/schedule",
    group: "Grand Finale",
    icon: CalendarDays,
    keywords: ["calendar", "ics", "ist", "day 1", "day 2"],
  },
  {
    label: "Digital ID Card",
    href: "/dashboard/id-card",
    group: "Grand Finale",
    icon: QrCode,
    keywords: ["qr", "pass", "png", "print", "check-in"],
  },
  {
    label: "Certificates",
    href: "/dashboard/certificates",
    group: "Grand Finale",
    icon: Award,
    keywords: ["pdf", "download", "verify", "winner"],
  },
  {
    label: "Announcements",
    href: "/dashboard/announcements",
    group: "Account",
    icon: Bell,
    keywords: ["notifications", "alerts", "updates", "unread"],
  },
  {
    label: "Support Centre",
    href: "/dashboard/support",
    group: "Account",
    icon: LifeBuoy,
    keywords: ["ticket", "help", "faq", "issue"],
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    group: "Account",
    icon: Settings,
    keywords: ["preferences", "motion", "reset", "logout", "security"],
  },
];

export const PARTICIPANT_NAV_GROUPS = [
  "Command",
  "Competition",
  "Grand Finale",
  "Account",
] as const;
