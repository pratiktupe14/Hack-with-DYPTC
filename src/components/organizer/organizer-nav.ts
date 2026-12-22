import {
  AlertTriangle,
  BedDouble,
  Bell,
  Boxes,
  Building2,
  Bus,
  Calendar,
  CheckSquare,
  ClipboardCheck,
  FileBarChart,
  Gavel,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  Network,
  QrCode,
  Receipt,
  Settings,
  User,
  Users,
  Utensils,
} from "lucide-react";
import type { ManagementNavItem } from "@/components/management/management-portal-layout";

export const ORGANIZER_NAV_GROUPS = [
  "Operations",
  "People & Desk",
  "Logistics",
  "Coordination",
  "Governance",
] as const;

export const ORGANIZER_NAV_ITEMS: ManagementNavItem[] = [
  { label: "Dashboard", href: "/organizer", group: "Operations", icon: LayoutDashboard },
  { label: "My Profile", href: "/organizer/profile", group: "Operations", icon: User },
  { label: "Committees", href: "/organizer/committees", group: "Operations", icon: Network },
  { label: "Task Board", href: "/organizer/tasks", group: "Operations", icon: CheckSquare },

  { label: "Teams Directory", href: "/organizer/teams", group: "People & Desk", icon: Users },
  { label: "Registration Desk", href: "/organizer/registration-desk", group: "People & Desk", icon: ClipboardCheck },
  { label: "Attendance & QR", href: "/organizer/attendance", group: "People & Desk", icon: QrCode },
  { label: "Volunteers", href: "/organizer/volunteers", group: "People & Desk", icon: Users },

  { label: "Venue & Tables", href: "/organizer/venue", group: "Logistics", icon: Building2 },
  { label: "Transportation", href: "/organizer/transport", group: "Logistics", icon: Bus },
  { label: "Food & Meals", href: "/organizer/food", group: "Logistics", icon: Utensils },
  { label: "Rest Areas", href: "/organizer/rest-areas", group: "Logistics", icon: BedDouble },
  { label: "Inventory", href: "/organizer/inventory", group: "Logistics", icon: Boxes },

  { label: "Mentors", href: "/organizer/mentors", group: "Coordination", icon: MessageSquare },
  { label: "Judges", href: "/organizer/judges", group: "Coordination", icon: Gavel },
  { label: "Event Schedule", href: "/organizer/schedule", group: "Coordination", icon: Calendar },
  { label: "Incidents", href: "/organizer/incidents", group: "Coordination", icon: AlertTriangle },
  { label: "Announcements", href: "/organizer/announcements", group: "Coordination", icon: Bell },
  { label: "Support Inbox", href: "/organizer/support", group: "Coordination", icon: LifeBuoy },

  { label: "Expenses", href: "/organizer/expenses", group: "Governance", icon: Receipt },
  { label: "Reports & Exports", href: "/organizer/reports", group: "Governance", icon: FileBarChart },
  { label: "Settings", href: "/organizer/settings", group: "Governance", icon: Settings },
];
