import type { ComponentType } from "react";
import {
  AlertTriangle,
  Bell,
  Boxes,
  Bus,
  Calendar,
  CheckSquare,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  PhoneCall,
  QrCode,
  Settings,
  ShieldCheck,
  User,
  Utensils,
} from "lucide-react";
import type { VolunteerDutyCategory } from "@/types/admin";

export interface VolunteerNavItem {
  label: string;
  href: string;
  group: "Field" | "Operations" | "Desk" | "Crew";
  icon: ComponentType<{ className?: string }>;
}

export const VOLUNTEER_NAV_GROUPS = [
  "Field",
  "Desk",
  "Operations",
  "Crew",
] as const;

export const VOLUNTEER_NAV_ITEMS: VolunteerNavItem[] = [
  { label: "Field Home", href: "/volunteer", group: "Field", icon: LayoutDashboard },
  { label: "QR Scanner", href: "/volunteer/scanner", group: "Field", icon: QrCode },
  { label: "My Duties", href: "/volunteer/duties", group: "Field", icon: ClipboardList },
  { label: "Shift Schedule", href: "/volunteer/shifts", group: "Field", icon: Calendar },

  { label: "Verify Participant", href: "/volunteer/verify", group: "Desk", icon: ShieldCheck },
  { label: "Attendance", href: "/volunteer/attendance", group: "Desk", icon: ClipboardCheck },
  { label: "Food Distribution", href: "/volunteer/food", group: "Desk", icon: Utensils },
  { label: "Digital ID Card", href: "/volunteer/id-card", group: "Desk", icon: CreditCard },

  { label: "Transportation", href: "/volunteer/transport", group: "Operations", icon: Bus },
  { label: "Inventory", href: "/volunteer/inventory", group: "Operations", icon: Boxes },
  { label: "Incidents", href: "/volunteer/incidents", group: "Operations", icon: AlertTriangle },
  { label: "Volunteer Tasks", href: "/volunteer/tasks", group: "Operations", icon: CheckSquare },

  { label: "Briefings", href: "/volunteer/announcements", group: "Crew", icon: Bell },
  { label: "Contacts", href: "/volunteer/contacts", group: "Crew", icon: PhoneCall },
  { label: "My Profile", href: "/volunteer/profile", group: "Crew", icon: User },
  { label: "Settings", href: "/volunteer/settings", group: "Crew", icon: Settings },
];

export interface VolunteerDeptPermissions {
  canCheckIn: boolean;
  canRedeemFood: boolean;
  canManageTransport: boolean;
  canManageInventory: boolean;
  canReportIncident: boolean;
  canVerifyKits: boolean;
}

export const VOLUNTEER_DEPT_PERMISSIONS: Record<
  VolunteerDutyCategory,
  VolunteerDeptPermissions
> = {
  "Registration desk": { canCheckIn: true, canRedeemFood: false, canManageTransport: false, canManageInventory: false, canReportIncident: true, canVerifyKits: true },
  "Technical support": { canCheckIn: false, canRedeemFood: false, canManageTransport: false, canManageInventory: true, canReportIncident: true, canVerifyKits: false },
  Hospitality: { canCheckIn: false, canRedeemFood: true, canManageTransport: false, canManageInventory: true, canReportIncident: true, canVerifyKits: true },
  "Food distribution": { canCheckIn: false, canRedeemFood: true, canManageTransport: false, canManageInventory: false, canReportIncident: true, canVerifyKits: false },
  Transportation: { canCheckIn: true, canRedeemFood: false, canManageTransport: true, canManageInventory: false, canReportIncident: true, canVerifyKits: false },
  "Venue coordination": { canCheckIn: false, canRedeemFood: false, canManageTransport: false, canManageInventory: true, canReportIncident: true, canVerifyKits: false },
  Photography: { canCheckIn: false, canRedeemFood: false, canManageTransport: false, canManageInventory: true, canReportIncident: true, canVerifyKits: false },
  "Stage management": { canCheckIn: false, canRedeemFood: false, canManageTransport: false, canManageInventory: true, canReportIncident: true, canVerifyKits: false },
  "Crowd management": { canCheckIn: true, canRedeemFood: false, canManageTransport: true, canManageInventory: false, canReportIncident: true, canVerifyKits: false },
};
