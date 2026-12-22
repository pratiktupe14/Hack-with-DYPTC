import type { ComponentType } from "react";
import {
  Award,
  BarChart3,
  Bell,
  Calendar,
  FileText,
  Globe,
  History,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Settings,
  ShieldAlert,
  Sliders,
  Users,
} from "lucide-react";

export interface JudgeNavItem {
  label: string;
  href: string;
  group: "Command" | "Evaluation" | "Governance" | "Panel";
  icon: ComponentType<{ className?: string }>;
}

export const JUDGE_NAV_GROUPS = [
  "Command",
  "Evaluation",
  "Governance",
  "Panel",
] as const;

export const JUDGE_NAV_ITEMS: JudgeNavItem[] = [
  { label: "Overview", href: "/judge", group: "Command", icon: LayoutDashboard },
  { label: "Assigned Teams", href: "/judge/assigned", group: "Command", icon: Users },
  { label: "Submissions", href: "/judge/submissions", group: "Command", icon: FileText },

  { label: "Online Evaluation", href: "/judge/online-evaluation", group: "Evaluation", icon: Globe },
  { label: "Grand Finale Eval", href: "/judge/finale-evaluation", group: "Evaluation", icon: Award },
  { label: "Scoring Rubrics", href: "/judge/rubrics", group: "Evaluation", icon: Sliders },

  { label: "COI Manager", href: "/judge/conflicts", group: "Governance", icon: ShieldAlert },
  { label: "Feedback Controls", href: "/judge/feedback", group: "Governance", icon: MessageSquare },
  { label: "Locks & Reopening", href: "/judge/locks", group: "Governance", icon: Lock },
  { label: "Internal Ranking", href: "/judge/leaderboard", group: "Governance", icon: BarChart3 },
  { label: "History & Audit", href: "/judge/history", group: "Governance", icon: History },

  { label: "Judging Schedule", href: "/judge/schedule", group: "Panel", icon: Calendar },
  { label: "Briefings", href: "/judge/announcements", group: "Panel", icon: Bell },
  { label: "Profile & Settings", href: "/judge/profile", group: "Panel", icon: Settings },
];
