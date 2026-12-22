export type ParticipantEventState =
  | "Registration Pending"
  | "Registered"
  | "Team Incomplete"
  | "Team Complete"
  | "Problem Selected"
  | "Idea Submitted"
  | "Under Evaluation"
  | "Shortlisted"
  | "Waitlisted"
  | "Not Shortlisted"
  | "Payment Pending"
  | "Payment Completed"
  | "Finale Confirmed"
  | "Checked In"
  | "Final Submission Completed"
  | "Event Completed";

export type DemoScenarioId =
  | "new-participant"
  | "team-leader"
  | "team-member"
  | "registered-team"
  | "submitted-team"
  | "shortlisted-team"
  | "waitlisted-team"
  | "payment-pending"
  | "confirmed-finalist"
  | "completed-participant";

export type ProgressStageStatus =
  | "Completed"
  | "Pending"
  | "Locked"
  | "Under Review"
  | "Rejected"
  | "Not Applicable";

export type RegistrationRecordStatus =
  | "Draft"
  | "Submitted"
  | "Under Review"
  | "Approved"
  | "Rejected"
  | "Changes Requested";

export type IdeaSubmissionStatus =
  | "Draft"
  | "Submitted"
  | "Under Review"
  | "Changes Requested"
  | "Accepted"
  | "Rejected";

export type ShortlistState =
  | "pending"
  | "shortlisted"
  | "waitlisted"
  | "not_shortlisted";

export type PaymentWorkflowState =
  | "not_eligible"
  | "pending"
  | "processing"
  | "successful"
  | "failed"
  | "refund_requested"
  | "refunded";

export interface ParticipantProfile {
  participantId: string;
  avatarDataUrl: string | null;
  fullName: string;
  email: string;
  mobile: string;
  college: string;
  university: string;
  degree: string;
  department: string;
  academicYear: string;
  city: string;
  state: string;
  githubUrl: string;
  linkedinUrl: string;
  skills: string[];
  dietaryPreference: string;
  emergencyContact: string;
}

export interface DashboardTeamMember {
  id: string;
  name: string;
  email: string;
  college: string;
  skills: string[];
  role: "Leader" | "Member";
  profileCompletion: number;
  invitationStatus: "Active" | "Pending" | "Declined";
}

export interface PendingTeamInvite {
  id: string;
  teamId: string;
  teamName: string;
  invitedBy: string;
  sentAt: string;
  status: "Pending" | "Accepted" | "Declined";
}

export interface DashboardTeam {
  id: string;
  name: string;
  inviteCode: string;
  description: string;
  track: string;
  members: DashboardTeamMember[];
  createdAt: string;
  isLeader: boolean;
}

export interface DashboardRegistration {
  registrationId: string;
  status: RegistrationRecordStatus;
  submittedAt: string | null;
  selectedTrack: string;
  notes: string;
  reviewFeedback: string | null;
}

export interface DashboardMissionOption {
  id: string;
  code: string;
  domain: string;
  difficulty: "Core" | "Advanced" | "Frontier";
  title: string;
  summary: string;
  industryPartner: string | null;
  deliverables: string[];
  evaluationCriteria: string[];
  resources: { label: string; url: string }[];
  isDemoOnly: boolean;
}

export interface LocalFileAttachment {
  name: string;
  sizeBytes: number;
  type: string;
  updatedAt: string;
}

export interface IdeaSubmissionVersion {
  version: number;
  submittedAt: string;
  title: string;
  status: IdeaSubmissionStatus;
  note: string;
}

export interface DashboardIdeaSubmission {
  status: IdeaSubmissionStatus;
  title: string;
  problemId: string | null;
  problemUnderstanding: string;
  proposedSolution: string;
  innovation: string;
  agenticArchitecture: string;
  techStack: string[];
  feasibility: string;
  expectedImpact: string;
  githubUrl: string;
  demoVideoUrl: string;
  presentationFile: LocalFileAttachment | null;
  additionalFiles: LocalFileAttachment[];
  lastSavedAt: string | null;
  submittedAt: string | null;
  deadlineLocked: boolean;
  history: IdeaSubmissionVersion[];
}

export interface PaymentTransaction {
  id: string;
  date: string;
  amountINR: number;
  status: PaymentWorkflowState;
  methodLabel: string;
  reference: string;
  isDemo: true;
}

export interface DashboardPayment {
  state: PaymentWorkflowState;
  amountINR: number;
  receiptId: string | null;
  paidAt: string | null;
  refundReason: string | null;
  transactions: PaymentTransaction[];
}

export interface DashboardFinale {
  confirmed: boolean;
  confirmedAt: string | null;
  checkedIn: boolean;
  checkedInAt: string | null;
  assignedTable: string | null;
  reportingTimeLabel: string;
  checklist: Record<string, boolean>;
}

export interface FinalSubmissionVersion {
  version: number;
  submittedAt: string;
  title: string;
  note: string;
}

export interface DashboardFinalSubmission {
  locked: boolean;
  submittedAt: string | null;
  lastSavedAt: string | null;
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  demoVideoUrl: string;
  presentationFile: LocalFileAttachment | null;
  architectureDiagram: LocalFileAttachment | null;
  documentationFile: LocalFileAttachment | null;
  techStack: string[];
  agenticImplementation: string;
  teamContributions: string;
  history: FinalSubmissionVersion[];
}

export interface MentorshipSlot {
  id: string;
  dayLabel: string;
  slotLabel: string;
  mode: "Online" | "Campus Booth";
  booked: boolean;
}

export interface MentorshipSession {
  id: string;
  topic: string;
  slotLabel: string;
  status: "Requested" | "Scheduled" | "Completed" | "Cancelled";
  feedback: string | null;
  meetingLink: string | null;
}

export interface DashboardMentorship {
  allocated: boolean;
  mentorName: string | null;
  mentorRole: string | null;
  expertise: string[];
  slots: MentorshipSlot[];
  sessions: MentorshipSession[];
}

export interface DashboardAnnouncement {
  id: string;
  title: string;
  body: string;
  category: "Important" | "Team" | "Submission" | "Payment" | "Evaluation" | "General";
  createdAt: string;
  read: boolean;
  isDemo: true;
}

export interface DashboardCertificate {
  id: string;
  certificateCode: string;
  type: "Participation" | "Finalist" | "Winner" | "Special Award";
  title: string;
  unlocked: boolean;
  issuedAt: string | null;
  awardNote: string;
}

export interface SupportTicketMessage {
  id: string;
  sender: "Participant" | "Help Desk (Demo)";
  text: string;
  sentAt: string;
}

export interface SupportTicket {
  id: string;
  category: "Registration" | "Team" | "Problem Statement" | "Submission" | "Payment" | "Logistics" | "Technical";
  priority: "Low" | "Normal" | "High";
  subject: string;
  description: string;
  attachmentName: string | null;
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  createdAt: string;
  messages: SupportTicketMessage[];
}

export interface ParticipantSettings {
  emailUpdates: boolean;
  submissionReminders: boolean;
  paymentAlerts: boolean;
  announcementPopups: boolean;
  reducedMotionPreferred: boolean;
  profileVisibility: "team" | "mentors-judges" | "private";
  twoFactorHintEnabled: boolean;
  timezone: "Asia/Kolkata";
  activeSessionLabel: string;
}

export interface ScheduleItem {
  id: string;
  day: "Online Round" | "Day 1 — 19 Feb 2027" | "Day 2 — 20 Feb 2027";
  timeLabel: string;
  title: string;
  category:
    | "Deadline"
    | "Ceremony"
    | "Hacking"
    | "Mentorship"
    | "Evaluation"
    | "Cultural"
    | "Awards";
  description: string;
  confirmedDate: boolean;
  upcoming?: boolean;
}

export interface ParticipantWorkspaceState {
  activeScenario: DemoScenarioId;
  eventState: ParticipantEventState;
  loggedOutPreview: boolean;
  missionsReleasedPreview: boolean;
  profile: ParticipantProfile;
  team: DashboardTeam | null;
  incomingInvites: PendingTeamInvite[];
  registration: DashboardRegistration;
  selectedMissionId: string | null;
  bookmarkedMissionIds: string[];
  ideaSubmission: DashboardIdeaSubmission;
  shortlistState: ShortlistState;
  shortlistNote: string | null;
  payment: DashboardPayment;
  finale: DashboardFinale;
  finalSubmission: DashboardFinalSubmission;
  mentorship: DashboardMentorship;
  announcements: DashboardAnnouncement[];
  certificates: DashboardCertificate[];
  supportTickets: SupportTicket[];
  scheduleReminders: string[];
  settings: ParticipantSettings;
}
