import type { ComponentType } from "react";
import {
  Activity,
  Award,
  BarChart3,
  BedDouble,
  Bell,
  Briefcase,
  Bus,
  CheckSquare,
  ClipboardList,
  CreditCard,
  FileBarChart,
  Flame,
  FolderKanban,
  Gavel,
  Globe,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  MessageSquare,
  QrCode,
  Rocket,
  Settings,
  ShieldCheck,
  Target,
  Trophy,
  Upload,
  User,
  UserCheck,
  Users,
  Utensils,
  Wallet,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  group:
    | "Command"
    | "Operations"
    | "Competition"
    | "People"
    | "Finale & Logistics"
    | "Growth & Support"
    | "Governance";
  icon: ComponentType<{ className?: string }>;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  // Command
  { label: "Dashboard", href: "/admin", group: "Command", icon: LayoutDashboard },
  { label: "My Profile", href: "/admin/profile", group: "Command", icon: User },
  { label: "Event Settings", href: "/admin/event", group: "Command", icon: Settings },
  { label: "Website CMS", href: "/admin/website", group: "Command", icon: Globe },

  // Operations
  { label: "Registrations", href: "/admin/registrations", group: "Operations", icon: ClipboardList },
  { label: "Participants", href: "/admin/participants", group: "Operations", icon: UserCheck },
  { label: "Teams", href: "/admin/teams", group: "Operations", icon: Users },

  // Competition
  { label: "Problem Statements", href: "/admin/missions", group: "Competition", icon: Target },
  { label: "Tracks", href: "/admin/tracks", group: "Competition", icon: Layers },
  { label: "Online Submissions", href: "/admin/submissions", group: "Competition", icon: Upload },
  { label: "Evaluation", href: "/admin/evaluation", group: "Competition", icon: BarChart3 },
  { label: "Shortlisting", href: "/admin/shortlisting", group: "Competition", icon: CheckSquare },
  { label: "Payments", href: "/admin/payments", group: "Competition", icon: CreditCard },

  // People
  { label: "Judges", href: "/admin/judges", group: "People", icon: Gavel },
  { label: "Mentors", href: "/admin/mentors", group: "People", icon: MessageSquare },
  { label: "Organizers", href: "/admin/organizers", group: "People", icon: ShieldCheck },
  { label: "Volunteers", href: "/admin/volunteers", group: "People", icon: Users },

  // Finale & Logistics
  { label: "Grand Finale", href: "/admin/finale", group: "Finale & Logistics", icon: Flame },
  { label: "Attendance & QR", href: "/admin/attendance", group: "Finale & Logistics", icon: QrCode },
  { label: "Rest Areas", href: "/admin/accommodation", group: "Finale & Logistics", icon: BedDouble },
  { label: "Transportation", href: "/admin/transport", group: "Finale & Logistics", icon: Bus },
  { label: "Food & Meals", href: "/admin/food", group: "Finale & Logistics", icon: Utensils },
  { label: "Final Submissions", href: "/admin/final-submissions", group: "Finale & Logistics", icon: Rocket },
  { label: "Results & Prizes", href: "/admin/results", group: "Finale & Logistics", icon: Trophy },
  { label: "Certificates", href: "/admin/certificates", group: "Finale & Logistics", icon: Award },

  // Growth & Support
  { label: "Sponsors CRM", href: "/admin/sponsors", group: "Growth & Support", icon: Briefcase },
  { label: "Announcements", href: "/admin/announcements", group: "Growth & Support", icon: Bell },
  { label: "Support Tickets", href: "/admin/support", group: "Growth & Support", icon: LifeBuoy },
  { label: "Finance & Budget", href: "/admin/finance", group: "Growth & Support", icon: Wallet },

  // Governance
  { label: "Reports & Exports", href: "/admin/reports", group: "Governance", icon: FileBarChart },
  { label: "Activity Logs", href: "/admin/activity-logs", group: "Governance", icon: Activity },
  { label: "Roles & Permissions", href: "/admin/roles", group: "Governance", icon: Lock },
  { label: "Settings", href: "/admin/settings", group: "Governance", icon: FolderKanban },
];

export const ADMIN_NAV_GROUPS = [
  "Command",
  "Operations",
  "Competition",
  "People",
  "Finale & Logistics",
  "Growth & Support",
  "Governance",
] as const;
