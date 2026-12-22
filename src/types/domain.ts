import type { ApplicationStatus, PortalRole } from "./event";

export interface ApiResponse<T> {
  data: T;
  isDemoData: boolean;
  source: "local-mock" | "backend";
  message?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  institution?: string;
  role: PortalRole;
  avatarFallback: string;
  isDemoRecord: boolean;
}

export interface TeamMember {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  institution: string;
  department: string;
  yearOfStudy: string;
  roleInTeam: "Leader" | "Member";
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface TeamRecord {
  id: string;
  teamCode: string;
  name: string;
  institution: string;
  city: string;
  state: string;
  trackId: string | null;
  missionId: string | null;
  status: ApplicationStatus;
  round: "online" | "offline";
  leader: TeamMember;
  members: TeamMember[];
  paymentStatus: "not_applicable" | "pending" | "verified" | "refunded" | "waived";
  checkedIn: boolean;
  submittedAt: string | null;
  isDemoRecord: boolean;
}

export interface MissionDomain {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  isLocked: boolean;
  iconKey: string;
  expectedDeliverables: string[];
}

export interface ProblemStatement {
  id: string;
  code: string;
  domainId: string;
  domainName: string;
  title: string;
  summary: string;
  fullDescription: string;
  industryPartner: string | null;
  requirements: string[];
  datasets: { label: string; url: string }[];
  expectedDeliverables: string[];
  pdfUrl: string | null;
  status: "revealing_soon" | "published" | "archived";
}

export interface ProjectSubmission {
  id: string;
  teamId: string;
  missionId: string | null;
  title: string;
  abstract: string;
  repoUrl: string;
  demoVideoUrl?: string;
  deckFileName?: string;
  status: "draft" | "submitted" | "under_review" | "evaluated";
  updatedAt: string;
  isDemoRecord: boolean;
}

export interface EvaluationScore {
  id: string;
  teamId: string;
  judgeId: string;
  round: "online" | "offline";
  criteria: {
    innovation: number;
    agenticArchitecture: number;
    technicalExecution: number;
    feasibility: number;
    presentation: number;
  };
  totalScore: number;
  feedback: string;
  evaluatedAt: string;
  isDemoRecord: boolean;
}

export interface PaymentRecord {
  id: string;
  teamId: string;
  round: "online" | "offline";
  amountINR: number;
  status: "proposed" | "pending" | "confirmed" | "refund_requested" | "refunded";
  referenceId: string;
  updatedAt: string;
  isDemoRecord: boolean;
}

export interface CertificateRecord {
  id: string;
  certificateCode: string;
  recipientName: string;
  teamName: string;
  category: "participation" | "shortlisted" | "winner" | "mentor" | "judge" | "volunteer";
  issueDate: string | null;
  verificationStatus: "valid" | "pending_issuance" | "revoked" | "not_found";
  isDemoRecord: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  audience: PortalRole[] | "all";
  priority: "normal" | "important" | "urgent";
  createdAt: string;
  isDemoRecord: boolean;
}

export interface RegistrationDraft {
  account: {
    fullName: string;
    email: string;
    phone: string;
  };
  team: {
    teamName: string;
    institution: string;
    city: string;
    state: string;
    preferredDomain: string;
  };
  leader: Omit<TeamMember, "id" | "roleInTeam">;
  members: Omit<TeamMember, "id" | "roleInTeam">[];
  proposal: {
    projectTitle: string;
    abstract: string;
    techStack: string;
    attachmentName: string;
  };
  agreements: {
    rulesAccepted: boolean;
    privacyAccepted: boolean;
  };
}
