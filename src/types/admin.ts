import type {
  IdeaSubmissionStatus,
  PaymentWorkflowState,
  RegistrationRecordStatus,
} from "./participant";

export type EventLifecycleStatus =
  | "Draft"
  | "Coming Soon"
  | "Registration Open"
  | "Registration Closed"
  | "Problem Statements Released"
  | "Submission Open"
  | "Submission Closed"
  | "Evaluation"
  | "Shortlisting Published"
  | "Payment Open"
  | "Finale Active"
  | "Results Published"
  | "Event Completed";

export type AdminRoleName =
  | "Super Admin"
  | "Admin"
  | "Organizer"
  | "Technical Head"
  | "Finance Head"
  | "Judge"
  | "Mentor"
  | "Volunteer"
  | "Participant";

export type PermissionAction =
  | "view"
  | "create"
  | "edit"
  | "delete"
  | "approve"
  | "publish"
  | "export";

export type MissionVisibilityStatus =
  | "Draft"
  | "Locked"
  | "Scheduled"
  | "Published"
  | "Archived";

export type ShortlistAdminStatus =
  | "Pending"
  | "Shortlisted"
  | "Waitlisted"
  | "Not Shortlisted"
  | "Disqualified";

export type SponsorPipelineStage =
  | "Lead"
  | "Contacted"
  | "Interested"
  | "Proposal Sent"
  | "Negotiation"
  | "Confirmed"
  | "Payment Pending"
  | "Received"
  | "Rejected";

export type SponsorCategory =
  | "Title Sponsor"
  | "Powered By Partner"
  | "Platinum Sponsor"
  | "Gold Sponsor"
  | "Silver Sponsor"
  | "Industry Problem Statement Partner"
  | "Technology Partner"
  | "Education Partner"
  | "Food and Beverage Partner"
  | "Transportation Partner"
  | "Community Partner"
  | "In-kind Sponsor"
  | "Custom Partnership";

export type AdminCertificateCategory =
  | "Participation"
  | "Finalist"
  | "Winner"
  | "Special award"
  | "Volunteer"
  | "Organizer"
  | "Mentor"
  | "Judge";

export interface AdminEventConfig {
  name: string;
  tagline: string;
  description: string;
  organizer: string;
  venue: string;
  eventDates: string;
  durationHours: number;
  teamSizeLabel: string;
  registrationOpenDate: string;
  registrationCloseDate: string;
  onlineFeeINR: number;
  offlineFeeINR: number;
  submissionDeadline: string;
  evaluationDeadline: string;
  shortlistDate: string;
  paymentDeadline: string;
  grandFinaleDates: string;
  resultDate: string;
  prizePoolINR: number;
  contactEmail: string;
  contactPhone: string;
  socialLinks: string;
  lifecycleStatus: EventLifecycleStatus;
  registrationStatus: "coming_soon" | "open" | "closed";
  problemVisibility: "revealing_soon" | "published";
  shortlistPublished: boolean;
  resultsPublished: boolean;
}

export interface CmsSectionItem {
  id: string;
  key: string;
  label: string;
  heading: string;
  body: string;
  imageUrl: string | null;
  imagePosition: "left" | "center" | "right";
  visible: boolean;
  order: number;
  draftSavedAt: string | null;
}

export interface AdminParticipant {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  year: string;
  city: string;
  state: string;
  teamId: string | null;
  registrationId: string | null;
  checkedIn: boolean;
  checkedInAt: string | null;
  checkedOutAt: string | null;
  certificateEligible: boolean;
  dietary: string;
  welcomeKitDistributed?: boolean;
  idCardDistributed?: boolean;
}

export interface AdminTeam {
  id: string;
  name: string;
  leaderId: string;
  leaderName: string;
  college: string;
  state: string;
  memberIds: string[];
  trackId: string;
  selectedMissionId: string | null;
  registrationStatus: RegistrationRecordStatus;
  shortlistStatus: ShortlistAdminStatus;
  paymentStatus: PaymentWorkflowState;
  disqualifiedReason: string | null;
  finaleConfirmed: boolean;
  assignedBuilding: string;
  assignedRoom: string;
  assignedTable: string;
  powerNeeds: string;
  createdAt: string;
  history: string[];
}

export interface AdminRegistration {
  id: string;
  teamId: string;
  teamName: string;
  leaderName: string;
  college: string;
  state: string;
  teamSize: number;
  registeredAt: string;
  status: RegistrationRecordStatus;
  paymentStatus: PaymentWorkflowState;
  reviewNotes: string;
  rejectionReason: string | null;
}

export interface AdminTrack {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  visible: boolean;
  archived: boolean;
  order: number;
}

export interface AdminMission {
  id: string;
  code: string;
  title: string;
  domain: string;
  industryPartner: string;
  description: string;
  background: string;
  objectives: string;
  expectedSolution: string;
  agenticRequirements: string;
  constraints: string;
  deliverables: string;
  criteria: string;
  resources: string;
  difficulty: "Core" | "Advanced" | "Frontier";
  capacity: number;
  releaseDate: string;
  status: MissionVisibilityStatus;
}

export interface AdminSubmission {
  id: string;
  teamId: string;
  teamName: string;
  missionId: string | null;
  title: string;
  abstract: string;
  githubUrl: string;
  demoVideoUrl: string;
  deckName: string | null;
  submittedAt: string;
  status: IdeaSubmissionStatus;
  assignedJudgeIds: string[];
  locked: boolean;
  reviewerNote: string;
}

export interface RubricCriterion {
  id: string;
  label: string;
  maxMarks: number;
}

export type EvaluationStatus =
  | "Draft"
  | "Submitted"
  | "Locked"
  | "Reopen Requested";

export interface AdminEvaluation {
  id: string;
  submissionId: string;
  teamId: string;
  judgeId: string;
  round?: "online" | "finale";
  scores: Record<string, number>;
  total: number;
  feedback: string;
  internalNotes?: string;
  participantSummary?: string;
  demoNotes?: string;
  conflictOfInterest: boolean;
  status?: EvaluationStatus;
  reopenReason?: string | null;
  lockedAt?: string | null;
  lastAutosavedAt?: string | null;
  feedbackPublished?: boolean;
  feedbackPublishedAt?: string | null;
  evaluatedAt: string;
}

export interface CoiDeclaration {
  id: string;
  judgeId: string;
  teamId: string;
  reason: string;
  declaredAt: string;
  status: "Active" | "Cleared" | "Withdrawn";
}

export interface JudgePreferences {
  activeJudgeId: string;
  autosaveEnabled: boolean;
  emailAlerts: boolean;
  reducedMotion: boolean;
  showConfidentialHints: boolean;
  readAnnouncementIds: string[];
  calibrationNotes: string;
}

export interface AdminPayment {
  id: string;
  teamId: string;
  teamName: string;
  amountINR: number;
  timestamp: string;
  method: string;
  status: PaymentWorkflowState;
  reconciled: boolean;
  receiptId: string;
  refundReason: string | null;
}

export interface AdminJudge {
  id: string;
  name: string;
  organization: string;
  expertise: string[];
  domains: string[];
  availability: "Available" | "Limited" | "Unavailable";
  active: boolean;
  conflictTeams: string[];
  isDemoPlaceholder: boolean;
}

export interface AdminMentor {
  id: string;
  name: string;
  organization: string;
  expertise: string[];
  domains: string[];
  assignedTeamIds: string[];
  availability: "Available" | "In Session" | "Off Shift";
  sessionsCompleted: number;
  feedbackAvgLabel: string;
  isDemoPlaceholder: boolean;
}

export interface AdminOrganizer {
  id: string;
  name: string;
  role: string;
  department: string;
  committee:
    | "Faculty Coordinators"
    | "Executive Leadership"
    | "Technical Committee"
    | "Event & Operations"
    | "Finance & Sponsorship"
    | "Marketing & Design"
    | "Startup & Corporate Relations"
    | "Community & Alumni";
  task: string;
  deadline: string;
  taskStatus: "Pending" | "In Progress" | "Completed";
  permissionRole: AdminRoleName;
}

export type VolunteerDutyCategory =
  | "Registration desk"
  | "Technical support"
  | "Hospitality"
  | "Food distribution"
  | "Transportation"
  | "Venue coordination"
  | "Photography"
  | "Stage management"
  | "Crowd management";

export interface AdminVolunteer {
  id: string;
  name: string;
  department: string;
  duty: VolunteerDutyCategory;
  location: string;
  shift: string;
  coordinator: string;
  present: boolean;
  taskCompleted: boolean;
  acknowledged?: boolean;
}

export interface RestAreaSpace {
  id: string;
  name: string;
  zone: string;
  mattressCapacity: number;
  assignedCount: number;
  beddingReady: boolean;
  specialNotes: string;
}

export interface TransportBus {
  id: string;
  busNumber: string;
  pickupLocation: string;
  reportingTime: string;
  route: string;
  capacity: number;
  assignedTeamIds: string[];
  coordinator: string;
  status: "Scheduled" | "Boarding" | "Departed" | "Arrived";
}

export interface MealScheduleRow {
  id: string;
  meal: "Breakfast" | "Lunch" | "Dinner" | "Snacks" | "Tea & Refreshments";
  plannedCount: number;
  redeemedCount: number;
  scheduleLabel: string;
}

export interface MealRedemption {
  id: string;
  participantId: string;
  mealId: string;
  timestamp: string;
}

export interface AdminFinalSubmission {
  id: string;
  teamId: string;
  teamName: string;
  title: string;
  repoUrl: string;
  liveUrl: string;
  videoUrl: string;
  deckName: string | null;
  architectureDoc: string | null;
  documentation: string | null;
  version: number;
  locked: boolean;
  assignedJudgeIds: string[];
  finalScore: number | null;
  evalStatus: "Pending" | "In Review" | "Evaluated";
  updatedAt: string;
}

export interface PrizeAllocation {
  id: string;
  label: string;
  amountINR: number;
  winnerTeamId: string | null;
  category: "Grand" | "Domain" | "Special";
}

export interface AdminCertificate {
  id: string;
  code: string;
  recipientId: string;
  recipientName: string;
  teamName: string;
  category: AdminCertificateCategory;
  issuedAt: string | null;
  revoked: boolean;
  reason?: string;
}

export interface AdminSponsor {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: SponsorCategory;
  stage: SponsorPipelineStage;
  proposedAmountINR: number;
  confirmedAmountINR: number;
  receivedAmountINR: number;
  inKindBenefit: string;
  deliverables: string;
  website: string;
  followUpDate: string;
  notes: string;
  isDemoProspect?: boolean;
}

export type AnnouncementAudience =
  | "All participants"
  | "Team leaders"
  | "Shortlisted teams"
  | "Finalists"
  | "Judges"
  | "Mentors"
  | "Organizers"
  | "Volunteers";

export interface AdminAnnouncement {
  id: string;
  title: string;
  body: string;
  priority: "Normal" | "Important" | "Urgent";
  audience: AnnouncementAudience;
  status: "Draft" | "Scheduled" | "Published" | "Archived";
  scheduledFor: string | null;
  createdAt: string;
  readCount: number;
}

export interface AdminTicketMessage {
  id: string;
  sender: "Participant" | "Admin (Demo)" | "Internal Note";
  text: string;
  sentAt: string;
}

export interface AdminSupportTicket {
  id: string;
  participantName: string;
  teamId: string | null;
  category: string;
  priority: "Low" | "Normal" | "High";
  assignedTo: string;
  subject: string;
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  createdAt: string;
  messages: AdminTicketMessage[];
}

export interface FinanceEntry {
  id: string;
  kind: "income" | "expense";
  category: string;
  label: string;
  plannedINR: number;
  actualINR: number;
  status: "Proposed" | "Confirmed" | "Paid" | "Received";
  date: string;
  invoiceRef: string;
  approved: boolean;
  sourceModule?: "manual" | "payments-auto" | "sponsors-auto";
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: AdminRoleName;
  module: string;
  action: string;
  recordId: string;
  previousValue: string;
  updatedValue: string;
  reason: string;
}

export type RolePermissionMatrix = Record<
  AdminRoleName,
  Record<PermissionAction, boolean>
>;

export interface AdminSettings {
  adminName: string;
  adminEmail: string;
  maintenancePreview: boolean;
  compactTables: boolean;
  reducedMotion: boolean;
  emailDigestEnabled: boolean;
  autoLogExports: boolean;
  activePreviewRole: AdminRoleName;
}

export type OrganizerRoleName =
  | "Faculty Coordinator"
  | "President"
  | "Vice President Internal"
  | "Vice President External"
  | "General Secretary"
  | "Committee Head"
  | "Committee Co-Head"
  | "Committee Member";

export type TaskStatus =
  | "Backlog"
  | "Assigned"
  | "In Progress"
  | "Blocked"
  | "Under Review"
  | "Completed"
  | "Cancelled";

export interface PortalProfileData {
  userId: string;
  avatarDataUrl: string | null;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  designation: string;
  committee: string;
  responsibilities: string[];
  reportingAuthority: string;
  availability: "Available" | "Busy" | "On Break" | "Unavailable";
  bio: string;
}

export interface CommitteeUnit {
  id: string;
  name: string;
  headName: string;
  coHeadName: string;
  memberCount: number;
  reportsTo: string;
  responsibilities: string;
  progressPct: number;
  permissionsLabel: string;
}

export interface TaskChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface TaskComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface OperationsTask {
  id: string;
  title: string;
  description: string;
  committee: string;
  assigneeName: string;
  assigneeType: "Organizer" | "Volunteer";
  priority: "Low" | "Normal" | "High" | "Critical";
  status: TaskStatus;
  deadline: string;
  overdue: boolean;
  attachmentName: string | null;
  checklist: TaskChecklistItem[];
  comments: TaskComment[];
  history: string[];
  updatedAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  totalQty: number;
  availableQty: number;
  damagedQty: number;
  missingQty: number;
  assignedTo: string;
  location: string;
  history: string[];
}

export type IncidentCategory =
  | "Technical issues"
  | "Internet problems"
  | "Power problems"
  | "Venue issues"
  | "Food issues"
  | "Transportation issues"
  | "Medical assistance"
  | "Safety concerns"
  | "Lost and found";

export interface OperationsIncident {
  id: string;
  title: string;
  category: IncidentCategory;
  priority: "Low" | "Normal" | "High" | "Critical";
  location: string;
  assignedTo: string;
  status: "Open" | "Escalated" | "In Progress" | "Resolved" | "Closed";
  description: string;
  resolutionNotes: string;
  reportedAt: string;
  history: string[];
}

export type ExpenseRequestStatus =
  | "Draft"
  | "Submitted"
  | "Under Review"
  | "Approved"
  | "Rejected"
  | "Paid";

export interface ExpenseRequest {
  id: string;
  committee: string;
  category: string;
  description: string;
  vendor: string;
  requestedAmountINR: number;
  approvedAmountINR: number;
  invoiceName: string | null;
  requestedBy: string;
  reviewedBy: string | null;
  status: ExpenseRequestStatus;
  reviewNote: string;
  submittedAt: string;
}

export interface OperationsScheduleItem {
  id: string;
  dayLabel: string;
  timeLabel: string;
  title: string;
  committee: string;
  owner: string;
  status: "Scheduled" | "In Progress" | "Delayed" | "Completed";
  delayNote: string;
  changeRequest: string;
}

export type OrganizerPermissionMatrix = Record<
  OrganizerRoleName,
  Record<PermissionAction, boolean>
>;

export interface OrganizerSettings {
  activeOrganizerRole: OrganizerRoleName;
  emailAlerts: boolean;
  taskReminders: boolean;
  incidentAlerts: boolean;
  compactTables: boolean;
  reducedMotion: boolean;
  defaultCommittee: string;
}

export interface SponsorBenefitRecord {
  id: string;
  partnerName: string;
  benefitType: "Cash sponsorship" | "In-kind sponsorship" | "Technology partnership" | "Software licenses" | "API credits" | "Workshop" | "Industry problem statement";
  benefitDescription: string;
  quantity: string;
  eligibility: string;
  activationPeriod: string;
  distributionStatus: "Pending" | "Proposed" | "Active" | "Distributed";
  publicVisible: boolean;
  internalRedemptionInfo: string;
  totalLicenses?: number;
  distributedCount?: number | null;
  redeemedCount?: number | null;
  durationLabel?: string;
  website?: string;
}

export interface JuryGovernanceSettings {
  allowJudgeRubricEdit: boolean;
  allowJudgeFeedbackPublish: boolean;
  allowJudgeCoiSelfClear: boolean;
}

export interface VolunteerPreferences {
  activeVolunteerId: string;
  shiftCheckedIn: boolean;
  shiftCheckedInAt: string | null;
  handoffNotes: string;
  readAnnouncementIds: string[];
  alertsEnabled: boolean;
  reducedMotion: boolean;
  compactMode: boolean;
  avatarDataUrl: string | null;
  phone: string;
  emergencyContact: string;
  skills: string[];
}

export interface CommandStoreState {
  eventConfig: AdminEventConfig;
  cmsSections: CmsSectionItem[];
  participants: AdminParticipant[];
  teams: AdminTeam[];
  registrations: AdminRegistration[];
  tracks: AdminTrack[];
  missions: AdminMission[];
  submissions: AdminSubmission[];
  rubric: RubricCriterion[];
  finaleRubric: RubricCriterion[];
  evaluations: AdminEvaluation[];
  coiDeclarations: CoiDeclaration[];
  judgePreferences: JudgePreferences;
  shortlistCapacity: number;
  shortlistThreshold: number;
  payments: AdminPayment[];
  judges: AdminJudge[];
  mentors: AdminMentor[];
  organizers: AdminOrganizer[];
  volunteers: AdminVolunteer[];
  restAreas: RestAreaSpace[];
  buses: TransportBus[];
  meals: MealScheduleRow[];
  mealRedemptions: MealRedemption[];
  finalSubmissions: AdminFinalSubmission[];
  prizeAllocations: PrizeAllocation[];
  certificates: AdminCertificate[];
  sponsors: AdminSponsor[];
  sponsorBenefits: SponsorBenefitRecord[];
  juryGovernance: JuryGovernanceSettings;
  announcements: AdminAnnouncement[];
  tickets: AdminSupportTicket[];
  financeEntries: FinanceEntry[];
  activityLogs: ActivityLogEntry[];
  rolePermissions: RolePermissionMatrix;
  settings: AdminSettings;
  adminProfile: PortalProfileData;
  organizerProfile: PortalProfileData;
  committees: CommitteeUnit[];
  tasks: OperationsTask[];
  inventory: InventoryItem[];
  incidents: OperationsIncident[];
  expenseRequests: ExpenseRequest[];
  scheduleItems: OperationsScheduleItem[];
  organizerPermissions: OrganizerPermissionMatrix;
  organizerSettings: OrganizerSettings;
  volunteerPreferences: VolunteerPreferences;
}
