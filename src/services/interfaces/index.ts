import type {
  AnnouncementItem,
  ApiResponse,
  CertificateRecord,
  EvaluationScore,
  MissionDomain,
  PaginatedResult,
  PaymentRecord,
  ProblemStatement,
  ProjectSubmission,
  RegistrationDraft,
  TeamRecord,
  UserProfile,
} from "@/types/domain";
import type { ApplicationStatus, RegistrationStatus } from "@/types/event";

/**
 * Typed service interfaces decoupling UI components from future Supabase / API
 * implementations. All current implementations operate strictly on local mock
 * data and never perform network mutations or claim real persistence.
 */

export interface IRegistrationService {
  getRegistrationStatus(): Promise<ApiResponse<RegistrationStatus>>;
  validateDraft(draft: RegistrationDraft): Promise<ApiResponse<{ valid: boolean; errors: string[] }>>;
  previewSubmission(draft: RegistrationDraft): Promise<ApiResponse<{ previewId: string; receivedAt: string }>>;
}

export interface IMissionService {
  listDomains(): Promise<ApiResponse<MissionDomain[]>>;
  listProblemStatements(filters?: {
    domainId?: string;
    query?: string;
  }): Promise<ApiResponse<ProblemStatement[]>>;
  getProblemStatementById(id: string): Promise<ApiResponse<ProblemStatement | null>>;
}

export interface ITeamService {
  listTeams(params?: {
    page?: number;
    pageSize?: number;
    status?: ApplicationStatus;
    query?: string;
  }): Promise<ApiResponse<PaginatedResult<TeamRecord>>>;
  getTeamById(id: string): Promise<ApiResponse<TeamRecord | null>>;
}

export interface ISubmissionService {
  getSubmissionByTeamId(teamId: string): Promise<ApiResponse<ProjectSubmission | null>>;
  listSubmissions(): Promise<ApiResponse<ProjectSubmission[]>>;
}

export interface IEvaluationService {
  listScoresByTeam(teamId: string): Promise<ApiResponse<EvaluationScore[]>>;
  listJudgeEvaluations(judgeId: string): Promise<ApiResponse<EvaluationScore[]>>;
}

export interface IPaymentService {
  listPayments(): Promise<ApiResponse<PaymentRecord[]>>;
  getTeamPayment(teamId: string): Promise<ApiResponse<PaymentRecord | null>>;
}

export interface ICertificateService {
  verifyById(id: string): Promise<ApiResponse<CertificateRecord | null>>;
  listCertificatesByRecipient(userId: string): Promise<ApiResponse<CertificateRecord[]>>;
}

export interface IAnnouncementService {
  listAnnouncements(): Promise<ApiResponse<AnnouncementItem[]>>;
}

export interface IAuthPlaceholderService {
  getDemoSessionUser(role: UserProfile["role"]): Promise<ApiResponse<UserProfile>>;
}

export interface IPortalServiceBundle {
  registration: IRegistrationService;
  missions: IMissionService;
  teams: ITeamService;
  submissions: ISubmissionService;
  evaluations: IEvaluationService;
  payments: IPaymentService;
  certificates: ICertificateService;
  announcements: IAnnouncementService;
  auth: IAuthPlaceholderService;
}
