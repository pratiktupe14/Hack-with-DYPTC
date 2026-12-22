"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createAdminSeedState } from "@/data/admin-seed";
import { useParticipantStore } from "./participant-store";
import type {
  ActivityLogEntry,
  AdminAnnouncement,
  AdminCertificate,
  AdminCertificateCategory,
  AdminEvaluation,
  AdminEventConfig,
  AdminJudge,
  AdminMentor,
  AdminMission,
  AdminOrganizer,
  AdminParticipant,
  AdminRoleName,
  AdminSettings,
  AdminSponsor,
  AdminTeam,
  AdminTrack,
  AdminVolunteer,
  CmsSectionItem,
  CoiDeclaration,
  CommandStoreState,
  CommitteeUnit,
  EventLifecycleStatus,
  ExpenseRequest,
  ExpenseRequestStatus,
  FinanceEntry,
  InventoryItem,
  JudgePreferences,
  JuryGovernanceSettings,
  MissionVisibilityStatus,
  OperationsIncident,
  OperationsScheduleItem,
  OperationsTask,
  OrganizerRoleName,
  OrganizerSettings,
  PermissionAction,
  PortalProfileData,
  PrizeAllocation,
  RestAreaSpace,
  RubricCriterion,
  ShortlistAdminStatus,
  SponsorBenefitRecord,
  TaskStatus,
  TransportBus,
  VolunteerPreferences,
} from "@/types/admin";
import type { RegistrationRecordStatus } from "@/types/participant";

export const COMMAND_STORAGE_KEY = "hwd-2027-command-hub-v1";

const nowIst = () =>
  `${new Date().toISOString().slice(0, 16).replace("T", " ")} IST`;

const PRIMARY_TEAM_ID = "DEMO-TEAM-407";
const PRIMARY_PART_ID = "DEMO-PART-2027-014";

function appendLog(
  state: CommandStoreState,
  entry: Omit<ActivityLogEntry, "id" | "timestamp" | "actor" | "role">
): ActivityLogEntry[] {
  const newEntry: ActivityLogEntry = {
    id: `LOG-${Date.now().toString().slice(-5)}-${Math.floor(Math.random() * 90 + 10)}`,
    timestamp: nowIst(),
    actor: state.settings.adminName,
    role: state.settings.activePreviewRole,
    ...entry,
  };
  return [newEntry, ...state.activityLogs].slice(0, 200);
}

function broadcastSync() {
  if (typeof window !== "undefined" && "BroadcastChannel" in window) {
    try {
      const ch = new BroadcastChannel("hwd-2027-sync");
      ch.postMessage({ type: "command-updated", at: Date.now() });
      ch.close();
    } catch {
      // Ignore BroadcastChannel restriction errors
    }
  }
}

function mirrorRegistrationToParticipant(teamId: string, status: RegistrationRecordStatus) {
  if (teamId !== PRIMARY_TEAM_ID) return;
  const p = useParticipantStore.getState();
  useParticipantStore.setState({
    registration: { ...p.registration, status },
  });
}

function mirrorShortlistToParticipant(teamId: string, status: ShortlistAdminStatus) {
  if (teamId !== PRIMARY_TEAM_ID) return;
  const map: Record<ShortlistAdminStatus, "pending" | "shortlisted" | "waitlisted" | "not_shortlisted"> = {
    Pending: "pending",
    Shortlisted: "shortlisted",
    Waitlisted: "waitlisted",
    "Not Shortlisted": "not_shortlisted",
    Disqualified: "not_shortlisted",
  };
  const p = useParticipantStore.getState();
  useParticipantStore.setState({
    shortlistState: map[status],
    payment:
      status === "Shortlisted" && p.payment.state === "not_eligible"
        ? { ...p.payment, state: "pending" }
        : p.payment,
  });
}

interface CommandActions {
  can: (action: PermissionAction) => boolean;
  logAction: (entry: Omit<ActivityLogEntry, "id" | "timestamp" | "actor" | "role">) => void;
  resetCommandDemo: () => void;
  importBackupJson: (json: string) => { ok: boolean; message: string };

  // Event & CMS
  updateEventConfig: (patch: Partial<AdminEventConfig>, reason?: string) => void;
  setLifecycleStatus: (status: EventLifecycleStatus, reason: string) => void;
  updateCmsSection: (id: string, patch: Partial<CmsSectionItem>) => void;
  moveCmsSection: (id: string, direction: "up" | "down") => void;
  publishCmsSimulation: () => void;
  restoreDefaultCms: () => void;

  // Registrations
  updateRegistrationStatus: (id: string, status: RegistrationRecordStatus, reason: string, notes?: string) => void;
  bulkApproveRegistrations: (ids: string[]) => void;

  // Participants
  upsertParticipant: (p: AdminParticipant) => void;
  deleteParticipant: (id: string) => void;

  // Teams
  upsertTeam: (t: AdminTeam) => void;
  updateTeamStatus: (id: string, status: RegistrationRecordStatus, reason: string) => void;
  disqualifyTeam: (id: string, reason: string) => void;
  restoreTeam: (id: string) => void;
  assignTeamFinaleSpace: (id: string, building: string, room: string, table: string, powerNeeds: string) => void;

  // Tracks & Missions
  upsertTrack: (t: AdminTrack) => void;
  toggleTrackArchive: (id: string) => void;
  moveTrack: (id: string, dir: "up" | "down") => void;
  upsertMission: (m: AdminMission) => void;
  duplicateMission: (id: string) => void;
  setMissionStatus: (id: string, status: MissionVisibilityStatus) => void;

  // Submissions & Evaluation
  updateSubmission: (id: string, patch: Partial<Pick<CommandStoreState["submissions"][number], "status" | "assignedJudgeIds" | "locked" | "reviewerNote">>) => void;
  updateRubric: (rubric: RubricCriterion[]) => void;
  updateFinaleRubric: (rubric: RubricCriterion[]) => void;
  recordEvaluation: (input: { submissionId: string; teamId: string; judgeId: string; scores: Record<string, number>; feedback: string; conflictOfInterest: boolean }) => void;
  autoAssignJudges: () => void;

  // Judge Portal & Admin-Judge-Participant Sync
  saveJudgeEvaluationDraft: (input: {
    submissionId: string;
    teamId: string;
    judgeId: string;
    round: "online" | "finale";
    scores: Record<string, number>;
    internalNotes: string;
    participantSummary: string;
    demoNotes?: string;
  }) => string;
  submitJudgeEvaluation: (input: {
    submissionId: string;
    teamId: string;
    judgeId: string;
    round: "online" | "finale";
    scores: Record<string, number>;
    internalNotes: string;
    participantSummary: string;
    demoNotes?: string;
    lockNow?: boolean;
  }) => { ok: boolean; message: string; evalId?: string };
  lockEvaluation: (evalId: string) => void;
  requestEvaluationReopen: (evalId: string, reason: string) => void;
  reopenEvaluation: (evalId: string, reason: string) => void;
  setFeedbackPublished: (
    evalId: string,
    published: boolean,
    participantSummary?: string
  ) => { ok: boolean; message: string };
  declareCoi: (input: { judgeId: string; teamId: string; reason: string }) => { ok: boolean; message: string };
  resolveCoi: (coiId: string, status: "Cleared" | "Withdrawn", reason: string) => void;
  updateJudgePreferences: (patch: Partial<JudgePreferences>) => void;
  markJudgeAnnouncementRead: (annId: string) => void;

  // Shortlisting
  setShortlistConfig: (capacity: number, threshold: number) => void;
  setTeamShortlist: (teamId: string, status: ShortlistAdminStatus, reason: string) => void;
  bulkShortlistTeams: (teamIds: string[], status: ShortlistAdminStatus) => void;
  publishShortlistSimulation: () => void;

  // Payments
  reconcilePayment: (id: string) => void;
  approveRefund: (id: string, reason: string) => void;
  simulatePaymentReceived: (teamId: string) => void;

  // People
  upsertJudge: (j: AdminJudge) => void;
  toggleJudgeActive: (id: string) => void;
  upsertMentor: (m: AdminMentor) => void;
  upsertOrganizer: (o: AdminOrganizer) => void;
  upsertVolunteer: (v: AdminVolunteer) => void;
  toggleVolunteerAttendance: (id: string) => void;

  // Attendance & Logistics
  checkInParticipant: (participantId: string) => { ok: boolean; message: string };
  checkOutParticipant: (participantId: string) => { ok: boolean; message: string };
  upsertRestArea: (ra: RestAreaSpace) => void;
  upsertBus: (bus: TransportBus) => void;
  assignTeamToBus: (busId: string, teamId: string) => { ok: boolean; message: string };
  redeemMeal: (participantId: string, mealId: string) => { ok: boolean; message: string };

  // Final Submissions & Results
  updateFinalSubmission: (id: string, patch: Partial<CommandStoreState["finalSubmissions"][number]>) => void;
  updatePrizeAllocation: (id: string, patch: Partial<PrizeAllocation>) => void;
  publishResultsSimulation: () => void;

  // Certificates
  issueCertificate: (input: { recipientId: string; recipientName: string; teamName: string; category: AdminCertificateCategory }) => void;
  bulkIssueParticipationCertificates: () => number;
  revokeCertificate: (id: string, reason: string) => void;
  regenerateCertificate: (id: string) => void;

  // Sponsors, Announcements, Support
  upsertSponsor: (s: AdminSponsor) => void;
  deleteSponsor: (id: string) => void;
  upsertAnnouncement: (a: AdminAnnouncement) => void;
  deleteAnnouncement: (id: string) => void;
  replyTicket: (id: string, text: string, sender: "Admin (Demo)" | "Internal Note") => void;
  updateTicketStatus: (id: string, status: CommandStoreState["tickets"][number]["status"]) => void;

  // Finance
  upsertFinanceEntry: (f: FinanceEntry) => void;
  approveFinanceEntry: (id: string) => void;
  deleteFinanceEntry: (id: string) => void;

  // Roles & Settings
  toggleRolePermission: (role: AdminRoleName, action: PermissionAction) => void;
  setActivePreviewRole: (role: AdminRoleName) => void;
  updateAdminSettings: (patch: Partial<AdminSettings>) => void;

  // Phase 09: Organizer Portal & Admin Profile/RBAC
  canOrganizer: (action: PermissionAction) => boolean;
  updateAdminProfile: (patch: Partial<PortalProfileData>) => void;
  updateOrganizerProfile: (patch: Partial<PortalProfileData>) => void;
  upsertCommittee: (c: CommitteeUnit) => void;
  upsertTask: (t: OperationsTask) => void;
  moveTaskStatus: (id: string, status: TaskStatus, actor: string) => void;
  toggleTaskChecklist: (taskId: string, itemId: string) => void;
  addTaskComment: (taskId: string, author: string, text: string) => void;
  reopenTask: (id: string, actor: string) => void;
  toggleParticipantDistribution: (participantId: string, kind: "kit" | "id") => void;
  upsertVolunteerSafe: (v: AdminVolunteer) => { ok: boolean; message: string };
  upsertInventoryItem: (item: InventoryItem) => void;
  adjustInventory: (id: string, mode: "issue" | "return" | "damaged" | "missing", qty: number, note: string) => { ok: boolean; message: string };
  upsertIncident: (inc: OperationsIncident) => void;
  updateIncidentStatus: (id: string, status: OperationsIncident["status"], resolutionNotes?: string) => void;
  submitExpenseRequest: (req: Omit<ExpenseRequest, "id" | "submittedAt" | "approvedAmountINR" | "reviewedBy" | "reviewNote">) => { ok: boolean; message: string };
  reviewExpenseRequest: (id: string, status: ExpenseRequestStatus, approvedAmountINR: number, reviewerName: string, note: string) => { ok: boolean; message: string };
  upsertScheduleItem: (item: OperationsScheduleItem) => void;
  updateOrganizerSettings: (patch: Partial<OrganizerSettings>) => void;
  toggleOrganizerPermission: (role: OrganizerRoleName, action: PermissionAction) => void;

  // Phase 10: Volunteer Portal
  updateVolunteerPreferences: (patch: Partial<VolunteerPreferences>) => void;
  toggleVolunteerShiftCheckIn: () => void;
  toggleVolunteerTaskCompleted: (id: string) => void;
  toggleVolunteerAcknowledge: (id: string) => void;
  markVolunteerAnnouncementRead: (annId: string) => void;

  // Phase 12: Sponsor benefits, jury governance & volunteer tickets
  upsertSponsorBenefit: (b: SponsorBenefitRecord) => void;
  deleteSponsorBenefit: (id: string) => void;
  updateJuryGovernance: (patch: Partial<JuryGovernanceSettings>) => void;
  createVolunteerSupportTicket: (input: { subject: string; category: string; priority: "Low" | "Normal" | "High"; reporterName: string }) => void;
}

export type CommandStore = CommandStoreState & CommandActions;

export const useCommandStore = create<CommandStore>()(
  persist(
    (set, get) => ({
      ...createAdminSeedState(),

      can: (action) => {
        const s = get();
        return Boolean(s.rolePermissions[s.settings.activePreviewRole]?.[action]);
      },

      logAction: (entry) =>
        set((s) => ({ activityLogs: appendLog(s, entry) })),

      resetCommandDemo: () => {
        if (typeof window !== "undefined") {
          window.localStorage.removeItem(COMMAND_STORAGE_KEY);
        }
        set(createAdminSeedState());
        broadcastSync();
      },

      importBackupJson: (json) => {
        try {
          const parsed = JSON.parse(json) as Partial<CommandStoreState>;
          if (!parsed.eventConfig || !Array.isArray(parsed.teams)) {
            return { ok: false, message: "Invalid demo backup structure." };
          }
          set((s) => ({ ...s, ...parsed }));
          broadcastSync();
          return { ok: true, message: "Demo backup restored locally." };
        } catch {
          return { ok: false, message: "Failed to parse JSON backup." };
        }
      },

      updateEventConfig: (patch, reason = "Updated event config") =>
        set((s) => ({
          eventConfig: { ...s.eventConfig, ...patch },
          activityLogs: appendLog(s, {
            module: "Event",
            action: "Update Config",
            recordId: "EVENT-2027",
            previousValue: s.eventConfig.lifecycleStatus,
            updatedValue: patch.lifecycleStatus ?? s.eventConfig.lifecycleStatus,
            reason,
          }),
        })),

      setLifecycleStatus: (status, reason) =>
        set((s) => ({
          eventConfig: { ...s.eventConfig, lifecycleStatus: status },
          activityLogs: appendLog(s, {
            module: "Event",
            action: "Lifecycle Change",
            recordId: "EVENT-2027",
            previousValue: s.eventConfig.lifecycleStatus,
            updatedValue: status,
            reason,
          }),
        })),

      updateCmsSection: (id, patch) =>
        set((s) => ({
          cmsSections: s.cmsSections.map((sec) =>
            sec.id === id ? { ...sec, ...patch, draftSavedAt: nowIst() } : sec
          ),
        })),

      moveCmsSection: (id, direction) =>
        set((s) => {
          const sorted = [...s.cmsSections].sort((a, b) => a.order - b.order);
          const idx = sorted.findIndex((x) => x.id === id);
          const target = direction === "up" ? idx - 1 : idx + 1;
          if (idx < 0 || target < 0 || target >= sorted.length) return s;
          [sorted[idx], sorted[target]] = [sorted[target], sorted[idx]];
          return {
            cmsSections: sorted.map((x, i) => ({ ...x, order: i + 1 })),
          };
        }),

      publishCmsSimulation: () =>
        set((s) => ({
          activityLogs: appendLog(s, {
            module: "CMS",
            action: "Simulate Publish",
            recordId: "CMS-DRAFT",
            previousValue: "Draft",
            updatedValue: "Published (Simulated Only)",
            reason: "Admin CMS demo publish — public site untouched",
          }),
        })),

      restoreDefaultCms: () =>
        set({ cmsSections: createAdminSeedState().cmsSections }),

      updateRegistrationStatus: (id, status, reason, notes) => {
        set((s) => {
          const target = s.registrations.find((r) => r.id === id);
          if (!target) return s;
          mirrorRegistrationToParticipant(target.teamId, status);
          return {
            registrations: s.registrations.map((r) =>
              r.id === id
                ? {
                    ...r,
                    status,
                    reviewNotes: notes ?? r.reviewNotes,
                    rejectionReason: status === "Rejected" ? reason : null,
                  }
                : r
            ),
            teams: s.teams.map((t) =>
              t.id === target.teamId
                ? { ...t, registrationStatus: status, history: [`Reg -> ${status}: ${reason}`, ...t.history] }
                : t
            ),
            activityLogs: appendLog(s, {
              module: "Registrations",
              action: status,
              recordId: id,
              previousValue: target.status,
              updatedValue: status,
              reason,
            }),
          };
        });
        broadcastSync();
      },

      bulkApproveRegistrations: (ids) => {
        set((s) => {
          const targetSet = new Set(ids);
          const teamIds = new Set(
            s.registrations.filter((r) => targetSet.has(r.id)).map((r) => r.teamId)
          );
          for (const tid of teamIds) mirrorRegistrationToParticipant(tid, "Approved");
          return {
            registrations: s.registrations.map((r) =>
              targetSet.has(r.id) ? { ...r, status: "Approved" } : r
            ),
            teams: s.teams.map((t) =>
              teamIds.has(t.id) ? { ...t, registrationStatus: "Approved" } : t
            ),
            activityLogs: appendLog(s, {
              module: "Registrations",
              action: "Bulk Approve",
              recordId: `${ids.length} records`,
              previousValue: "Mixed",
              updatedValue: "Approved",
              reason: "Bulk administrative approval (Demo)",
            }),
          };
        });
        broadcastSync();
      },

      upsertParticipant: (p) =>
        set((s) => {
          const exists = s.participants.some((x) => x.id === p.id);
          return {
            participants: exists
              ? s.participants.map((x) => (x.id === p.id ? p : x))
              : [p, ...s.participants],
            activityLogs: appendLog(s, {
              module: "Participants",
              action: exists ? "Edit" : "Create",
              recordId: p.id,
              previousValue: exists ? "Existing" : "None",
              updatedValue: p.fullName,
              reason: "Participant directory update",
            }),
          };
        }),

      deleteParticipant: (id) =>
        set((s) => ({
          participants: s.participants.filter((x) => x.id !== id),
          activityLogs: appendLog(s, {
            module: "Participants",
            action: "Delete",
            recordId: id,
            previousValue: "Active",
            updatedValue: "Removed",
            reason: "Admin removed fictional participant",
          }),
        })),

      upsertTeam: (t) =>
        set((s) => {
          const exists = s.teams.some((x) => x.id === t.id);
          return {
            teams: exists ? s.teams.map((x) => (x.id === t.id ? t : x)) : [t, ...s.teams],
            activityLogs: appendLog(s, {
              module: "Teams",
              action: exists ? "Edit" : "Create",
              recordId: t.id,
              previousValue: exists ? "Existing" : "None",
              updatedValue: t.name,
              reason: "Team record update",
            }),
          };
        }),

      updateTeamStatus: (id, status, reason) => {
        set((s) => {
          const t = s.teams.find((x) => x.id === id);
          if (!t) return s;
          mirrorRegistrationToParticipant(id, status);
          return {
            teams: s.teams.map((x) =>
              x.id === id ? { ...x, registrationStatus: status, history: [`Status -> ${status}: ${reason}`, ...x.history] } : x
            ),
            registrations: s.registrations.map((r) =>
              r.teamId === id ? { ...r, status } : r
            ),
            activityLogs: appendLog(s, {
              module: "Teams",
              action: "Status Change",
              recordId: id,
              previousValue: t.registrationStatus,
              updatedValue: status,
              reason,
            }),
          };
        });
        broadcastSync();
      },

      disqualifyTeam: (id, reason) => {
        set((s) => {
          mirrorShortlistToParticipant(id, "Disqualified");
          return {
            teams: s.teams.map((t) =>
              t.id === id
                ? {
                    ...t,
                    shortlistStatus: "Disqualified",
                    disqualifiedReason: reason,
                    finaleConfirmed: false,
                    history: [`Disqualified: ${reason}`, ...t.history],
                  }
                : t
            ),
            activityLogs: appendLog(s, {
              module: "Teams",
              action: "Disqualify",
              recordId: id,
              previousValue: "Eligible",
              updatedValue: "Disqualified",
              reason,
            }),
          };
        });
        broadcastSync();
      },

      restoreTeam: (id) =>
        set((s) => ({
          teams: s.teams.map((t) =>
            t.id === id
              ? { ...t, shortlistStatus: "Pending", disqualifiedReason: null, history: ["Eligibility restored", ...t.history] }
              : t
          ),
          activityLogs: appendLog(s, {
            module: "Teams",
            action: "Restore",
            recordId: id,
            previousValue: "Disqualified",
            updatedValue: "Pending",
            reason: "Eligibility restored by admin",
          }),
        })),

      assignTeamFinaleSpace: (id, building, room, table, powerNeeds) => {
        set((s) => {
          if (id === PRIMARY_TEAM_ID) {
            const p = useParticipantStore.getState();
            useParticipantStore.setState({
              finale: { ...p.finale, assignedTable: `${building} · ${room} · ${table}` },
            });
          }
          return {
            teams: s.teams.map((t) =>
              t.id === id ? { ...t, assignedBuilding: building, assignedRoom: room, assignedTable: table, powerNeeds } : t
            ),
            activityLogs: appendLog(s, {
              module: "Grand Finale",
              action: "Allocate Space",
              recordId: id,
              previousValue: "Previous",
              updatedValue: `${building} / ${room} / ${table}`,
              reason: "Venue assignment updated",
            }),
          };
        });
        broadcastSync();
      },

      upsertTrack: (t) =>
        set((s) => {
          const exists = s.tracks.some((x) => x.id === t.id);
          return {
            tracks: exists ? s.tracks.map((x) => (x.id === t.id ? t : x)) : [...s.tracks, t],
          };
        }),

      toggleTrackArchive: (id) =>
        set((s) => ({
          tracks: s.tracks.map((t) => (t.id === id ? { ...t, archived: !t.archived } : t)),
        })),

      moveTrack: (id, dir) =>
        set((s) => {
          const arr = [...s.tracks].sort((a, b) => a.order - b.order);
          const idx = arr.findIndex((x) => x.id === id);
          const next = dir === "up" ? idx - 1 : idx + 1;
          if (idx < 0 || next < 0 || next >= arr.length) return s;
          [arr[idx], arr[next]] = [arr[next], arr[idx]];
          return { tracks: arr.map((x, i) => ({ ...x, order: i + 1 })) };
        }),

      upsertMission: (m) =>
        set((s) => {
          const exists = s.missions.some((x) => x.id === m.id);
          return {
            missions: exists ? s.missions.map((x) => (x.id === m.id ? m : x)) : [m, ...s.missions],
            activityLogs: appendLog(s, {
              module: "Missions",
              action: exists ? "Edit" : "Create",
              recordId: m.id,
              previousValue: exists ? "Existing" : "None",
              updatedValue: m.status,
              reason: "Problem statement CRUD (admin demo only)",
            }),
          };
        }),

      duplicateMission: (id) =>
        set((s) => {
          const src = s.missions.find((m) => m.id === id);
          if (!src) return s;
          const copy: AdminMission = {
            ...src,
            id: `DEMO-PS-${Math.floor(10 + Math.random() * 89)}`,
            code: `${src.code}-COPY`,
            title: `${src.title} (Copy)`,
            status: "Draft",
          };
          return { missions: [copy, ...s.missions] };
        }),

      setMissionStatus: (id, status) => {
        set((s) => {
          if (status === "Published") {
            useParticipantStore.setState({ missionsReleasedPreview: true });
          }
          return {
            missions: s.missions.map((m) => (m.id === id ? { ...m, status } : m)),
            activityLogs: appendLog(s, {
              module: "Missions",
              action: "Visibility Change",
              recordId: id,
              previousValue: "Previous",
              updatedValue: status,
              reason: "Isolated admin mission visibility toggle",
            }),
          };
        });
        broadcastSync();
      },

      updateSubmission: (id, patch) =>
        set((s) => ({
          submissions: s.submissions.map((sub) => (sub.id === id ? { ...sub, ...patch } : sub)),
          activityLogs: appendLog(s, {
            module: "Submissions",
            action: "Update",
            recordId: id,
            previousValue: "Previous",
            updatedValue: patch.status ?? "Modified",
            reason: patch.reviewerNote ?? "Submission review update",
          }),
        })),

      updateRubric: (rubric) => {
        set((s) => ({
          rubric,
          activityLogs: appendLog(s, {
            module: "Evaluation",
            action: "Update Round 1 Rubric",
            recordId: "RUBRIC-R1",
            previousValue: `${s.rubric.length} criteria`,
            updatedValue: `${rubric.length} criteria (${rubric.reduce((a, b) => a + b.maxMarks, 0)} marks)`,
            reason: "Configurable scoring rubric updated",
          }),
        }));
        broadcastSync();
      },

      updateFinaleRubric: (finaleRubric) => {
        set((s) => ({
          finaleRubric,
          activityLogs: appendLog(s, {
            module: "Evaluation",
            action: "Update Finale Rubric",
            recordId: "RUBRIC-R2",
            previousValue: `${s.finaleRubric.length} criteria`,
            updatedValue: `${finaleRubric.length} criteria (${finaleRubric.reduce((a, b) => a + b.maxMarks, 0)} marks)`,
            reason: "Grand Finale scoring rubric updated",
          }),
        }));
        broadcastSync();
      },

      recordEvaluation: ({ submissionId, teamId, judgeId, scores, feedback, conflictOfInterest }) => {
        set((s) => {
          const total = Object.values(scores).reduce((sum, n) => sum + Number(n || 0), 0);
          const existing = s.evaluations.find(
            (e) => e.submissionId === submissionId && e.judgeId === judgeId
          );
          const nextEntry: AdminEvaluation = {
            ...(existing ?? {}),
            id: existing?.id ?? `DEMO-EVAL-${Date.now().toString().slice(-4)}`,
            submissionId,
            teamId,
            judgeId,
            round: existing?.round ?? "online",
            scores,
            total,
            feedback,
            internalNotes: existing?.internalNotes ?? feedback,
            participantSummary: existing?.participantSummary ?? "",
            conflictOfInterest,
            status: existing?.status === "Locked" ? "Locked" : "Submitted",
            evaluatedAt: nowIst(),
          };
          return {
            evaluations: existing
              ? s.evaluations.map((e) => (e.id === existing.id ? nextEntry : e))
              : [nextEntry, ...s.evaluations],
            activityLogs: appendLog(s, {
              module: "Evaluation",
              action: "Score Recorded",
              recordId: submissionId,
              previousValue: existing ? String(existing.total) : "None",
              updatedValue: String(total),
              reason: `Judge ${judgeId} submitted demo score`,
            }),
          };
        });
        broadcastSync();
      },

      saveJudgeEvaluationDraft: ({
        submissionId,
        teamId,
        judgeId,
        round,
        scores,
        internalNotes,
        participantSummary,
        demoNotes,
      }) => {
        const s = get();
        const existing = s.evaluations.find(
          (e) => e.submissionId === submissionId && e.judgeId === judgeId && (e.round ?? "online") === round
        );
        if (existing?.status === "Locked") return existing.id;
        const total = Object.values(scores).reduce((sum, n) => sum + Number(n || 0), 0);
        const evalId = existing?.id ?? `DEMO-EVAL-${round === "finale" ? "F" : ""}${Date.now().toString().slice(-4)}`;
        const stamp = nowIst();
        const nextEntry: AdminEvaluation = {
          ...(existing ?? {}),
          id: evalId,
          submissionId,
          teamId,
          judgeId,
          round,
          scores,
          total,
          feedback: internalNotes || existing?.feedback || "",
          internalNotes,
          participantSummary,
          demoNotes: demoNotes ?? existing?.demoNotes ?? "",
          conflictOfInterest: existing?.conflictOfInterest ?? false,
          status: existing?.status === "Reopen Requested" ? "Reopen Requested" : "Draft",
          lastAutosavedAt: stamp,
          evaluatedAt: stamp,
        };
        set((curr) => ({
          evaluations: existing
            ? curr.evaluations.map((e) => (e.id === existing.id ? nextEntry : e))
            : [nextEntry, ...curr.evaluations],
        }));
        broadcastSync();
        return evalId;
      },

      submitJudgeEvaluation: ({
        submissionId,
        teamId,
        judgeId,
        round,
        scores,
        internalNotes,
        participantSummary,
        demoNotes,
        lockNow = false,
      }) => {
        const s = get();
        const activeCoi = s.coiDeclarations.some(
          (c) => c.judgeId === judgeId && c.teamId === teamId && c.status === "Active"
        );
        if (activeCoi) {
          return {
            ok: false,
            message: "Scoring blocked: active Conflict of Interest (COI) declared for this team.",
          };
        }
        const existing = s.evaluations.find(
          (e) => e.submissionId === submissionId && e.judgeId === judgeId && (e.round ?? "online") === round
        );
        if (existing?.status === "Locked") {
          return {
            ok: false,
            message: "Evaluation is locked. Submit a reopen request before modifying scores.",
          };
        }
        const total = Object.values(scores).reduce((sum, n) => sum + Number(n || 0), 0);
        const evalId = existing?.id ?? `DEMO-EVAL-${round === "finale" ? "F" : ""}${Date.now().toString().slice(-4)}`;
        const stamp = nowIst();
        const nextStatus = lockNow ? "Locked" : "Submitted";
        const nextEntry: AdminEvaluation = {
          ...(existing ?? {}),
          id: evalId,
          submissionId,
          teamId,
          judgeId,
          round,
          scores,
          total,
          feedback: internalNotes || participantSummary || "Demo evaluation recorded.",
          internalNotes,
          participantSummary,
          demoNotes: demoNotes ?? existing?.demoNotes ?? "",
          conflictOfInterest: false,
          status: nextStatus,
          reopenReason: null,
          lockedAt: lockNow ? stamp : null,
          lastAutosavedAt: stamp,
          evaluatedAt: stamp,
        };
        set((curr) => ({
          evaluations: existing
            ? curr.evaluations.map((e) => (e.id === existing.id ? nextEntry : e))
            : [nextEntry, ...curr.evaluations],
          finalSubmissions:
            round === "finale"
              ? curr.finalSubmissions.map((fs) => {
                  if (fs.id !== submissionId) return fs;
                  const relevant = (existing
                    ? curr.evaluations.map((e) => (e.id === existing.id ? nextEntry : e))
                    : [nextEntry, ...curr.evaluations]
                  ).filter((e) => e.submissionId === submissionId && !e.conflictOfInterest);
                  const avg = relevant.length
                    ? Math.round((relevant.reduce((acc, e) => acc + e.total, 0) / relevant.length) * 10) / 10
                    : total;
                  return {
                    ...fs,
                    finalScore: avg,
                    evalStatus: lockNow ? "Evaluated" : "In Review",
                    updatedAt: stamp,
                  };
                })
              : curr.finalSubmissions,
          activityLogs: appendLog(curr, {
            module: "Judge Portal",
            action: lockNow ? `Submit & Lock (${round})` : `Submit Eval (${round})`,
            recordId: evalId,
            previousValue: existing?.status ?? "New",
            updatedValue: `${nextStatus} · ${total}`,
            reason: `Judge ${judgeId} evaluated ${teamId}`,
          }),
        }));
        broadcastSync();
        return {
          ok: true,
          message: lockNow
            ? `Evaluation ${evalId} submitted & locked (${total} marks, demo synced).`
            : `Evaluation ${evalId} submitted (${total} marks, demo synced).`,
          evalId,
        };
      },

      lockEvaluation: (evalId) => {
        const stamp = nowIst();
        set((s) => {
          const target = s.evaluations.find((e) => e.id === evalId);
          if (!target) return s;
          return {
            evaluations: s.evaluations.map((e) =>
              e.id === evalId ? { ...e, status: "Locked", lockedAt: stamp, reopenReason: null } : e
            ),
            activityLogs: appendLog(s, {
              module: "Judge Portal",
              action: "Lock Evaluation",
              recordId: evalId,
              previousValue: target.status ?? "Submitted",
              updatedValue: "Locked",
              reason: `Score locked by ${target.judgeId}`,
            }),
          };
        });
        broadcastSync();
      },

      requestEvaluationReopen: (evalId, reason) => {
        set((s) => {
          const target = s.evaluations.find((e) => e.id === evalId);
          if (!target) return s;
          return {
            evaluations: s.evaluations.map((e) =>
              e.id === evalId ? { ...e, status: "Reopen Requested", reopenReason: reason } : e
            ),
            activityLogs: appendLog(s, {
              module: "Judge Portal",
              action: "Reopen Requested",
              recordId: evalId,
              previousValue: target.status ?? "Locked",
              updatedValue: "Reopen Requested",
              reason,
            }),
          };
        });
        broadcastSync();
      },

      reopenEvaluation: (evalId, reason) => {
        set((s) => {
          const target = s.evaluations.find((e) => e.id === evalId);
          if (!target) return s;
          return {
            evaluations: s.evaluations.map((e) =>
              e.id === evalId ? { ...e, status: "Draft", lockedAt: null, reopenReason: null } : e
            ),
            activityLogs: appendLog(s, {
              module: "Evaluation",
              action: "Reopen Evaluation",
              recordId: evalId,
              previousValue: target.status ?? "Locked",
              updatedValue: "Draft",
              reason,
            }),
          };
        });
        broadcastSync();
      },

      setFeedbackPublished: (evalId, published, participantSummary) => {
        const s = get();
        const target = s.evaluations.find((e) => e.id === evalId);
        if (!target) return { ok: false, message: "Evaluation record not found." };
        const cleanSummary = (participantSummary ?? target.participantSummary ?? "").trim();
        if (published && cleanSummary.length < 10) {
          return { ok: false, message: "Enter at least 10 characters of participant-safe feedback before publishing." };
        }
        const stamp = nowIst();
        set((curr) => ({
          evaluations: curr.evaluations.map((e) =>
            e.id === evalId
              ? {
                  ...e,
                  participantSummary: cleanSummary || e.participantSummary,
                  feedbackPublished: published,
                  feedbackPublishedAt: published ? stamp : null,
                }
              : e
          ),
          activityLogs: appendLog(curr, {
            module: "Feedback Controls",
            action: published ? "Publish Demo Feedback" : "Unpublish Feedback",
            recordId: evalId,
            previousValue: target.feedbackPublished ? "Published" : "Unpublished",
            updatedValue: published ? "Published (Summary Only)" : "Unpublished",
            reason: published ? "Controlled participant-facing summary published (no official scores)" : "Withdrawn from participant view",
          }),
        }));
        if (target.teamId === PRIMARY_TEAM_ID) {
          const p = useParticipantStore.getState();
          const annId = `judge-fb-${evalId}`;
          const restAnns = p.announcements.filter((a) => a.id !== annId);
          useParticipantStore.setState({
            announcements: published
              ? [
                  {
                    id: annId,
                    title: `Judge Feedback Summary (${target.round === "finale" ? "Grand Finale" : "Round 1"} · DEMO)`,
                    body: `${cleanSummary} (Qualitative summary only — unofficial demo notice; numeric scores remain internal.)`,
                    category: "Evaluation",
                    createdAt: stamp,
                    read: false,
                    isDemo: true,
                  },
                  ...restAnns,
                ]
              : restAnns,
            registration: {
              ...p.registration,
              reviewFeedback: published ? `[DEMO Judge Summary] ${cleanSummary}` : null,
            },
          });
        }
        broadcastSync();
        return {
          ok: true,
          message: published
            ? "Participant-safe feedback published (synced to Participant Demo when applicable; scores remain private)."
            : "Feedback unpublished and removed from participant preview.",
        };
      },

      declareCoi: ({ judgeId, teamId, reason }) => {
        const s = get();
        if (s.coiDeclarations.some((c) => c.judgeId === judgeId && c.teamId === teamId && c.status === "Active")) {
          return { ok: false, message: "An active COI declaration already exists for this team." };
        }
        const entry: CoiDeclaration = {
          id: `DEMO-COI-${Date.now().toString().slice(-4)}`,
          judgeId,
          teamId,
          reason: reason.trim(),
          declaredAt: nowIst(),
          status: "Active",
        };
        set((curr) => ({
          coiDeclarations: [entry, ...curr.coiDeclarations],
          judges: curr.judges.map((j) =>
            j.id === judgeId && !j.conflictTeams.includes(teamId)
              ? { ...j, conflictTeams: [...j.conflictTeams, teamId] }
              : j
          ),
          evaluations: curr.evaluations.map((e) =>
            e.judgeId === judgeId && e.teamId === teamId
              ? { ...e, conflictOfInterest: true }
              : e
          ),
          activityLogs: appendLog(curr, {
            module: "COI Manager",
            action: "Declare COI",
            recordId: `${judgeId} / ${teamId}`,
            previousValue: "Clear",
            updatedValue: "Active COI (Scoring Blocked)",
            reason: entry.reason,
          }),
        }));
        broadcastSync();
        return { ok: true, message: `COI declared for ${teamId}. Scoring is now blocked for this judge.` };
      },

      resolveCoi: (coiId, status, reason) => {
        set((curr) => {
          const target = curr.coiDeclarations.find((c) => c.id === coiId);
          if (!target) return curr;
          return {
            coiDeclarations: curr.coiDeclarations.map((c) =>
              c.id === coiId ? { ...c, status } : c
            ),
            judges: curr.judges.map((j) =>
              j.id === target.judgeId
                ? { ...j, conflictTeams: j.conflictTeams.filter((tid) => tid !== target.teamId) }
                : j
            ),
            evaluations: curr.evaluations.map((e) =>
              e.judgeId === target.judgeId && e.teamId === target.teamId
                ? { ...e, conflictOfInterest: false }
                : e
            ),
            activityLogs: appendLog(curr, {
              module: "COI Manager",
              action: `COI ${status}`,
              recordId: coiId,
              previousValue: target.status,
              updatedValue: status,
              reason,
            }),
          };
        });
        broadcastSync();
      },

      updateJudgePreferences: (patch) =>
        set((s) => ({
          judgePreferences: { ...s.judgePreferences, ...patch },
        })),

      markJudgeAnnouncementRead: (annId) =>
        set((s) => ({
          judgePreferences: {
            ...s.judgePreferences,
            readAnnouncementIds: s.judgePreferences.readAnnouncementIds.includes(annId)
              ? s.judgePreferences.readAnnouncementIds
              : [...s.judgePreferences.readAnnouncementIds, annId],
          },
        })),

      autoAssignJudges: () =>
        set((s) => {
          const activeJudges = s.judges.filter((j) => j.active);
          if (activeJudges.length === 0) return s;
          return {
            submissions: s.submissions.map((sub, idx) => ({
              ...sub,
              assignedJudgeIds: [activeJudges[idx % activeJudges.length].id],
            })),
            activityLogs: appendLog(s, {
              module: "Evaluation",
              action: "Auto Assign Judges",
              recordId: "ALL-SUBS",
              previousValue: "Manual",
              updatedValue: "Balanced Round-Robin",
              reason: "Automated demo allocation",
            }),
          };
        }),

      setShortlistConfig: (capacity, threshold) =>
        set({ shortlistCapacity: capacity, shortlistThreshold: threshold }),

      setTeamShortlist: (teamId, status, reason) => {
        set((s) => {
          mirrorShortlistToParticipant(teamId, status);
          return {
            teams: s.teams.map((t) =>
              t.id === teamId
                ? {
                    ...t,
                    shortlistStatus: status,
                    paymentStatus:
                      status === "Shortlisted" && t.paymentStatus === "not_eligible"
                        ? "pending"
                        : t.paymentStatus,
                    history: [`Shortlist -> ${status}: ${reason}`, ...t.history],
                  }
                : t
            ),
            activityLogs: appendLog(s, {
              module: "Shortlisting",
              action: status,
              recordId: teamId,
              previousValue: "Previous",
              updatedValue: status,
              reason,
            }),
          };
        });
        broadcastSync();
      },

      bulkShortlistTeams: (teamIds, status) => {
        set((s) => {
          const setIds = new Set(teamIds);
          for (const tid of teamIds) mirrorShortlistToParticipant(tid, status);
          return {
            teams: s.teams.map((t) =>
              setIds.has(t.id) ? { ...t, shortlistStatus: status } : t
            ),
          };
        });
        broadcastSync();
      },

      publishShortlistSimulation: () =>
        set((s) => ({
          eventConfig: { ...s.eventConfig, shortlistPublished: true },
          activityLogs: appendLog(s, {
            module: "Shortlisting",
            action: "Publish Simulation",
            recordId: "SHORTLIST",
            previousValue: "Draft",
            updatedValue: "Published (Simulated Only)",
            reason: "Admin confirmed simulated shortlist publication",
          }),
        })),

      reconcilePayment: (id) =>
        set((s) => ({
          payments: s.payments.map((p) => (p.id === id ? { ...p, reconciled: true } : p)),
          activityLogs: appendLog(s, {
            module: "Payments",
            action: "Reconcile",
            recordId: id,
            previousValue: "Unreconciled",
            updatedValue: "Reconciled",
            reason: "Simulated reconciliation",
          }),
        })),

      approveRefund: (id, reason) =>
        set((s) => ({
          payments: s.payments.map((p) =>
            p.id === id ? { ...p, status: "refunded", refundReason: reason } : p
          ),
          activityLogs: appendLog(s, {
            module: "Payments",
            action: "Refund (Demo)",
            recordId: id,
            previousValue: "Successful/Requested",
            updatedValue: "Refunded (Demo)",
            reason,
          }),
        })),

      simulatePaymentReceived: (teamId) => {
        set((s) => {
          const team = s.teams.find((t) => t.id === teamId);
          if (!team) return s;
          if (teamId === PRIMARY_TEAM_ID) {
            useParticipantStore.getState().initiateDemoPayment();
          }
          const existing = s.payments.find((p) => p.teamId === teamId);
          const txn = {
            id: existing?.id ?? `DEMO-TXN-${Math.floor(1000 + Math.random() * 8999)}`,
            teamId,
            teamName: team.name,
            amountINR: s.eventConfig.offlineFeeINR,
            timestamp: nowIst(),
            method: "DEMO Simulated Admin Record",
            status: "successful" as const,
            reconciled: true,
            receiptId: `DEMO-RCPT-${Date.now().toString().slice(-4)}`,
            refundReason: null,
          };
          return {
            payments: existing
              ? s.payments.map((p) => (p.teamId === teamId ? txn : p))
              : [txn, ...s.payments],
            teams: s.teams.map((t) =>
              t.id === teamId ? { ...t, paymentStatus: "successful" } : t
            ),
          };
        });
        broadcastSync();
      },

      upsertJudge: (j) =>
        set((s) => ({
          judges: s.judges.some((x) => x.id === j.id)
            ? s.judges.map((x) => (x.id === j.id ? j : x))
            : [...s.judges, j],
        })),

      toggleJudgeActive: (id) =>
        set((s) => ({
          judges: s.judges.map((j) => (j.id === id ? { ...j, active: !j.active } : j)),
        })),

      upsertMentor: (m) =>
        set((s) => ({
          mentors: s.mentors.some((x) => x.id === m.id)
            ? s.mentors.map((x) => (x.id === m.id ? m : x))
            : [...s.mentors, m],
        })),

      upsertOrganizer: (o) =>
        set((s) => ({
          organizers: s.organizers.some((x) => x.id === o.id)
            ? s.organizers.map((x) => (x.id === o.id ? o : x))
            : [...s.organizers, o],
        })),

      upsertVolunteer: (v) =>
        set((s) => ({
          volunteers: s.volunteers.some((x) => x.id === v.id)
            ? s.volunteers.map((x) => (x.id === v.id ? v : x))
            : [...s.volunteers, v],
        })),

      toggleVolunteerAttendance: (id) =>
        set((s) => ({
          volunteers: s.volunteers.map((v) =>
            v.id === id ? { ...v, present: !v.present } : v
          ),
        })),

      checkInParticipant: (participantId) => {
        const s = get();
        const cleaned = participantId.includes("|") ? participantId.split("|")[1] : participantId.trim();
        const p = s.participants.find((x) => x.id.toUpperCase() === cleaned.toUpperCase());
        if (!p) return { ok: false, message: `Participant ID "${cleaned}" not found in demo directory.` };
        if (p.checkedIn) return { ok: false, message: `Duplicate blocked: ${p.fullName} is already checked in (${p.checkedInAt}).` };
        const stamp = nowIst();
        set((curr) => ({
          participants: curr.participants.map((x) =>
            x.id === p.id ? { ...x, checkedIn: true, checkedInAt: stamp } : x
          ),
          activityLogs: appendLog(curr, {
            module: "Attendance",
            action: "Check-In",
            recordId: p.id,
            previousValue: "Not Checked In",
            updatedValue: "Checked In",
            reason: "Demo QR / manual verification",
          }),
        }));
        if (p.id === PRIMARY_PART_ID) {
          useParticipantStore.getState().simulateCheckIn();
        }
        broadcastSync();
        return { ok: true, message: `${p.fullName} checked in successfully (${stamp}).` };
      },

      checkOutParticipant: (participantId) => {
        const s = get();
        const p = s.participants.find((x) => x.id === participantId);
        if (!p || !p.checkedIn) return { ok: false, message: "Participant is not checked in." };
        const stamp = nowIst();
        set((curr) => ({
          participants: curr.participants.map((x) =>
            x.id === p.id ? { ...x, checkedOutAt: stamp } : x
          ),
        }));
        return { ok: true, message: `${p.fullName} checked out (${stamp}).` };
      },

      upsertRestArea: (ra) =>
        set((s) => ({
          restAreas: s.restAreas.some((x) => x.id === ra.id)
            ? s.restAreas.map((x) => (x.id === ra.id ? ra : x))
            : [...s.restAreas, ra],
        })),

      upsertBus: (bus) =>
        set((s) => ({
          buses: s.buses.some((x) => x.id === bus.id)
            ? s.buses.map((x) => (x.id === bus.id ? bus : x))
            : [...s.buses, bus],
        })),

      assignTeamToBus: (busId, teamId) => {
        const s = get();
        const bus = s.buses.find((b) => b.id === busId);
        const team = s.teams.find((t) => t.id === teamId);
        if (!bus || !team) return { ok: false, message: "Bus or team not found." };
        if (bus.assignedTeamIds.includes(teamId)) return { ok: false, message: "Team already assigned to this bus." };
        const currentSeats = bus.assignedTeamIds.reduce(
          (sum, id) => sum + (s.teams.find((t) => t.id === id)?.memberIds.length ?? 1),
          0
        );
        if (currentSeats + team.memberIds.length > bus.capacity) {
          return { ok: false, message: `Overbooking blocked! Only ${bus.capacity - currentSeats} seats left.` };
        }
        set({
          buses: s.buses.map((b) =>
            b.id === busId ? { ...b, assignedTeamIds: [...b.assignedTeamIds, teamId] } : b
          ),
        });
        return { ok: true, message: `Assigned ${team.name} (${team.memberIds.length} seats) to ${bus.busNumber}.` };
      },

      redeemMeal: (participantId, mealId) => {
        const s = get();
        const p = s.participants.find((x) => x.id.toUpperCase() === participantId.trim().toUpperCase());
        if (!p) return { ok: false, message: "Participant ID not found." };
        const dup = s.mealRedemptions.some((r) => r.participantId === p.id && r.mealId === mealId);
        if (dup) return { ok: false, message: `Duplicate blocked: ${p.fullName} already redeemed this meal.` };
        set({
          mealRedemptions: [
            { id: `MR-${Date.now()}`, participantId: p.id, mealId, timestamp: nowIst() },
            ...s.mealRedemptions,
          ],
          meals: s.meals.map((m) =>
            m.id === mealId ? { ...m, redeemedCount: m.redeemedCount + 1 } : m
          ),
        });
        return { ok: true, message: `Meal redeemed for ${p.fullName} (Demo).` };
      },

      updateFinalSubmission: (id, patch) =>
        set((s) => ({
          finalSubmissions: s.finalSubmissions.map((f) =>
            f.id === id ? { ...f, ...patch, updatedAt: nowIst() } : f
          ),
        })),

      updatePrizeAllocation: (id, patch) =>
        set((s) => ({
          prizeAllocations: s.prizeAllocations.map((p) =>
            p.id === id ? { ...p, ...patch } : p
          ),
        })),

      publishResultsSimulation: () =>
        set((s) => ({
          eventConfig: { ...s.eventConfig, resultsPublished: true, lifecycleStatus: "Results Published" },
          activityLogs: appendLog(s, {
            module: "Results",
            action: "Publish Results (Simulated)",
            recordId: "RESULTS-2027",
            previousValue: "Unpublished",
            updatedValue: "Published (Demo Only)",
            reason: "Admin confirmed simulated publication — public /results unchanged",
          }),
        })),

      issueCertificate: ({ recipientId, recipientName, teamName, category }) => {
        set((s) => {
          const code = `DEMO-CERT-${category.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 899)}`;
          const newCert: AdminCertificate = {
            id: `ac-${Date.now()}`,
            code,
            recipientId,
            recipientName,
            teamName,
            category,
            issuedAt: new Date().toISOString().slice(0, 10),
            revoked: false,
          };
          if (recipientId === PRIMARY_PART_ID) {
            const p = useParticipantStore.getState();
            useParticipantStore.setState({
              certificates: p.certificates.map((c) =>
                c.type.toLowerCase() === category.toLowerCase()
                  ? { ...c, unlocked: true, issuedAt: newCert.issuedAt, certificateCode: code }
                  : c
              ),
            });
          }
          return {
            certificates: [newCert, ...s.certificates],
            activityLogs: appendLog(s, {
              module: "Certificates",
              action: "Issue",
              recordId: code,
              previousValue: "Locked",
              updatedValue: "Issued (Demo)",
              reason: `Issued ${category} demo certificate`,
            }),
          };
        });
        broadcastSync();
      },

      bulkIssueParticipationCertificates: () => {
        const s = get();
        const existingIds = new Set(
          s.certificates.filter((c) => c.category === "Participation" && !c.revoked).map((c) => c.recipientId)
        );
        const targets = s.participants.filter((p) => p.certificateEligible && !existingIds.has(p.id));
        const today = new Date().toISOString().slice(0, 10);
        const created: AdminCertificate[] = targets.map((p, idx) => ({
          id: `ac-bulk-${Date.now()}-${idx}`,
          code: `DEMO-CERT-PAR-${Math.floor(100 + Math.random() * 899)}-${idx}`,
          recipientId: p.id,
          recipientName: p.fullName,
          teamName: s.teams.find((t) => t.id === p.teamId)?.name ?? "Participant",
          category: "Participation",
          issuedAt: today,
          revoked: false,
        }));
        if (created.length > 0) {
          set((curr) => ({
            certificates: [...created, ...curr.certificates],
            activityLogs: appendLog(curr, {
              module: "Certificates",
              action: "Bulk Issue",
              recordId: `${created.length} certs`,
              previousValue: "Pending",
              updatedValue: "Issued (Demo)",
              reason: "Bulk participation generation",
            }),
          }));
          if (targets.some((t) => t.id === PRIMARY_PART_ID)) {
            const p = useParticipantStore.getState();
            useParticipantStore.setState({
              certificates: p.certificates.map((c) =>
                c.type === "Participation" ? { ...c, unlocked: true, issuedAt: today } : c
              ),
            });
          }
          broadcastSync();
        }
        return created.length;
      },

      revokeCertificate: (id, reason) =>
        set((s) => ({
          certificates: s.certificates.map((c) =>
            c.id === id ? { ...c, revoked: true, reason } : c
          ),
          activityLogs: appendLog(s, {
            module: "Certificates",
            action: "Revoke",
            recordId: id,
            previousValue: "Issued",
            updatedValue: "Revoked",
            reason,
          }),
        })),

      regenerateCertificate: (id) =>
        set((s) => ({
          certificates: s.certificates.map((c) =>
            c.id === id
              ? {
                  ...c,
                  revoked: false,
                  issuedAt: new Date().toISOString().slice(0, 10),
                  code: `${c.code}-R`,
                }
              : c
          ),
        })),

      upsertSponsor: (sp) =>
        set((s) => ({
          sponsors: s.sponsors.some((x) => x.id === sp.id)
            ? s.sponsors.map((x) => (x.id === sp.id ? sp : x))
            : [sp, ...s.sponsors],
        })),

      deleteSponsor: (id) =>
        set((s) => ({ sponsors: s.sponsors.filter((x) => x.id !== id) })),

      upsertAnnouncement: (a) => {
        set((s) => {
          if (a.status === "Published") {
            const p = useParticipantStore.getState();
            if (!p.announcements.some((x) => x.title === a.title)) {
              useParticipantStore.setState({
                announcements: [
                  {
                    id: a.id,
                    title: a.title,
                    body: a.body,
                    category: a.priority === "Urgent" || a.priority === "Important" ? "Important" : "General",
                    createdAt: a.createdAt,
                    read: false,
                    isDemo: true,
                  },
                  ...p.announcements,
                ],
              });
            }
          }
          return {
            announcements: s.announcements.some((x) => x.id === a.id)
              ? s.announcements.map((x) => (x.id === a.id ? a : x))
              : [a, ...s.announcements],
          };
        });
        broadcastSync();
      },

      deleteAnnouncement: (id) =>
        set((s) => ({ announcements: s.announcements.filter((a) => a.id !== id) })),

      replyTicket: (id, text, sender) => {
        set((s) => {
          if (sender === "Admin (Demo)") {
            const p = useParticipantStore.getState();
            if (p.supportTickets.some((t) => t.id === id)) {
              useParticipantStore.setState({
                supportTickets: p.supportTickets.map((t) =>
                  t.id === id
                    ? {
                        ...t,
                        messages: [
                          ...t.messages,
                          { id: `msg-${Date.now()}`, sender: "Help Desk (Demo)", text, sentAt: nowIst() },
                        ],
                      }
                    : t
                ),
              });
            }
          }
          return {
            tickets: s.tickets.map((t) =>
              t.id === id
                ? {
                    ...t,
                    messages: [
                      ...t.messages,
                      { id: `tm-${Date.now()}`, sender, text, sentAt: nowIst() },
                    ],
                  }
                : t
            ),
          };
        });
        broadcastSync();
      },

      updateTicketStatus: (id, status) =>
        set((s) => ({
          tickets: s.tickets.map((t) => (t.id === id ? { ...t, status } : t)),
        })),

      upsertFinanceEntry: (f) =>
        set((s) => ({
          financeEntries: s.financeEntries.some((x) => x.id === f.id)
            ? s.financeEntries.map((x) => (x.id === f.id ? f : x))
            : [f, ...s.financeEntries],
        })),

      approveFinanceEntry: (id) =>
        set((s) => ({
          financeEntries: s.financeEntries.map((f) =>
            f.id === id ? { ...f, approved: true } : f
          ),
          activityLogs: appendLog(s, {
            module: "Finance",
            action: "Approve",
            recordId: id,
            previousValue: "Unapproved",
            updatedValue: "Approved",
            reason: "Finance demo approval",
          }),
        })),

      deleteFinanceEntry: (id) =>
        set((s) => ({ financeEntries: s.financeEntries.filter((f) => f.id !== id) })),

      toggleRolePermission: (role, action) =>
        set((s) => ({
          rolePermissions: {
            ...s.rolePermissions,
            [role]: {
              ...s.rolePermissions[role],
              [action]: !s.rolePermissions[role][action],
            },
          },
        })),

      setActivePreviewRole: (role) =>
        set((s) => ({ settings: { ...s.settings, activePreviewRole: role } })),

      updateAdminSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),

      // ================= Phase 09 Actions =================
      canOrganizer: (action) => {
        const s = get();
        return Boolean(s.organizerPermissions[s.organizerSettings.activeOrganizerRole]?.[action]);
      },

      updateAdminProfile: (patch) => {
        set((s) => ({
          adminProfile: { ...s.adminProfile, ...patch },
          settings: {
            ...s.settings,
            adminName: patch.fullName ?? s.settings.adminName,
            adminEmail: patch.email ?? s.settings.adminEmail,
          },
          activityLogs: appendLog(s, {
            module: "Admin Profile",
            action: "Profile Updated",
            recordId: s.adminProfile.userId,
            previousValue: s.adminProfile.fullName,
            updatedValue: patch.fullName ?? s.adminProfile.fullName,
            reason: "Updated local admin demo profile",
          }),
        }));
        broadcastSync();
      },

      updateOrganizerProfile: (patch) => {
        set((s) => ({
          organizerProfile: { ...s.organizerProfile, ...patch },
          activityLogs: appendLog(s, {
            module: "Organizer Profile",
            action: "Profile Updated",
            recordId: s.organizerProfile.userId,
            previousValue: s.organizerProfile.fullName,
            updatedValue: patch.fullName ?? s.organizerProfile.fullName,
            reason: "Updated local organizer demo profile",
          }),
        }));
        broadcastSync();
      },

      upsertCommittee: (c) => {
        set((s) => ({
          committees: s.committees.some((x) => x.id === c.id)
            ? s.committees.map((x) => (x.id === c.id ? c : x))
            : [...s.committees, c],
          activityLogs: appendLog(s, {
            module: "Committees",
            action: "Committee Updated",
            recordId: c.id,
            previousValue: "Previous",
            updatedValue: `${c.name} (${c.progressPct}%)`,
            reason: "Committee hierarchy sync",
          }),
        }));
        broadcastSync();
      },

      upsertTask: (t) => {
        set((s) => {
          const exists = s.tasks.some((x) => x.id === t.id);
          return {
            tasks: exists
              ? s.tasks.map((x) => (x.id === t.id ? { ...t, updatedAt: nowIst() } : x))
              : [{ ...t, updatedAt: nowIst() }, ...s.tasks],
            activityLogs: appendLog(s, {
              module: "Tasks",
              action: exists ? "Task Updated" : "Task Created",
              recordId: t.id,
              previousValue: exists ? "Existing" : "New",
              updatedValue: `${t.title} (${t.status})`,
              reason: `Assigned to ${t.assigneeName}`,
            }),
          };
        });
        broadcastSync();
      },

      moveTaskStatus: (id, status, actor) => {
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status,
                  updatedAt: nowIst(),
                  history: [`${actor} moved to ${status} (${nowIst()})`, ...t.history],
                }
              : t
          ),
          activityLogs: appendLog(s, {
            module: "Tasks",
            action: "Status Change",
            recordId: id,
            previousValue: "Previous",
            updatedValue: status,
            reason: `Moved by ${actor}`,
          }),
        }));
        broadcastSync();
      },

      toggleTaskChecklist: (taskId, itemId) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  checklist: t.checklist.map((c) =>
                    c.id === itemId ? { ...c, done: !c.done } : c
                  ),
                  updatedAt: nowIst(),
                }
              : t
          ),
        })),

      addTaskComment: (taskId, author, text) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  comments: [
                    ...t.comments,
                    { id: `cm-${Date.now()}`, author, text, createdAt: nowIst() },
                  ],
                  updatedAt: nowIst(),
                }
              : t
          ),
        })),

      reopenTask: (id, actor) => {
        get().moveTaskStatus(id, "In Progress", `${actor} (Reopened)`);
      },

      toggleParticipantDistribution: (participantId, kind) => {
        set((s) => ({
          participants: s.participants.map((p) =>
            p.id === participantId
              ? kind === "kit"
                ? { ...p, welcomeKitDistributed: !p.welcomeKitDistributed }
                : { ...p, idCardDistributed: !p.idCardDistributed }
              : p
          ),
          activityLogs: appendLog(s, {
            module: "Registration Desk",
            action: kind === "kit" ? "Welcome Kit Toggle" : "ID Card Toggle",
            recordId: participantId,
            previousValue: "Previous",
            updatedValue: "Updated",
            reason: "Desk distribution update",
          }),
        }));
        broadcastSync();
      },

      upsertVolunteerSafe: (v) => {
        const s = get();
        const overlap = s.volunteers.find(
          (existing) =>
            existing.id !== v.id &&
            existing.name.toLowerCase() === v.name.toLowerCase() &&
            existing.shift.toLowerCase() === v.shift.toLowerCase()
        );
        if (overlap) {
          return {
            ok: false,
            message: `Overlapping shift blocked: ${v.name} is already assigned to "${overlap.shift}" at ${overlap.location}.`,
          };
        }
        set((curr) => ({
          volunteers: curr.volunteers.some((x) => x.id === v.id)
            ? curr.volunteers.map((x) => (x.id === v.id ? v : x))
            : [v, ...curr.volunteers],
          activityLogs: appendLog(curr, {
            module: "Volunteers",
            action: "Assign / Update",
            recordId: v.id,
            previousValue: "Roster",
            updatedValue: `${v.duty} · ${v.shift}`,
            reason: "Shared volunteer roster update",
          }),
        }));
        broadcastSync();
        return { ok: true, message: `Volunteer ${v.name} saved to shared roster.` };
      },

      upsertInventoryItem: (item) => {
        set((s) => ({
          inventory: s.inventory.some((x) => x.id === item.id)
            ? s.inventory.map((x) => (x.id === item.id ? item : x))
            : [item, ...s.inventory],
          activityLogs: appendLog(s, {
            module: "Inventory",
            action: "Item Saved",
            recordId: item.id,
            previousValue: "Stock",
            updatedValue: `${item.availableQty}/${item.totalQty} avail`,
            reason: item.name,
          }),
        }));
        broadcastSync();
      },

      adjustInventory: (id, mode, qty, note) => {
        const s = get();
        const item = s.inventory.find((x) => x.id === id);
        if (!item) return { ok: false, message: "Inventory item not found." };
        if (qty <= 0) return { ok: false, message: "Quantity must be greater than 0." };

        let nextAvail = item.availableQty;
        let nextDamaged = item.damagedQty;
        let nextMissing = item.missingQty;

        if (mode === "issue") {
          if (qty > item.availableQty) {
            return { ok: false, message: `Insufficient stock: only ${item.availableQty} available.` };
          }
          nextAvail -= qty;
        } else if (mode === "return") {
          if (item.availableQty + qty > item.totalQty) {
            return { ok: false, message: `Exceeds total stock (${item.totalQty}).` };
          }
          nextAvail += qty;
        } else if (mode === "damaged") {
          if (qty > item.availableQty) {
            return { ok: false, message: "Cannot mark more damaged than available." };
          }
          nextAvail -= qty;
          nextDamaged += qty;
        } else if (mode === "missing") {
          if (qty > item.availableQty) {
            return { ok: false, message: "Cannot mark more missing than available." };
          }
          nextAvail -= qty;
          nextMissing += qty;
        }

        set((curr) => ({
          inventory: curr.inventory.map((x) =>
            x.id === id
              ? {
                  ...x,
                  availableQty: nextAvail,
                  damagedQty: nextDamaged,
                  missingQty: nextMissing,
                  history: [`${mode.toUpperCase()} ${qty}: ${note} (${nowIst()})`, ...x.history],
                }
              : x
          ),
          activityLogs: appendLog(curr, {
            module: "Inventory",
            action: `Stock ${mode}`,
            recordId: id,
            previousValue: String(item.availableQty),
            updatedValue: String(nextAvail),
            reason: note,
          }),
        }));
        broadcastSync();
        return { ok: true, message: `${item.name} updated (${nextAvail} available).` };
      },

      upsertIncident: (inc) => {
        set((s) => ({
          incidents: s.incidents.some((x) => x.id === inc.id)
            ? s.incidents.map((x) => (x.id === inc.id ? inc : x))
            : [inc, ...s.incidents],
          activityLogs: appendLog(s, {
            module: "Incidents",
            action: "Incident Logged",
            recordId: inc.id,
            previousValue: "None",
            updatedValue: `${inc.priority} · ${inc.status}`,
            reason: inc.title,
          }),
        }));
        broadcastSync();
      },

      updateIncidentStatus: (id, status, resolutionNotes) => {
        set((s) => ({
          incidents: s.incidents.map((inc) =>
            inc.id === id
              ? {
                  ...inc,
                  status,
                  resolutionNotes: resolutionNotes ?? inc.resolutionNotes,
                  history: [`Status -> ${status} (${nowIst()})`, ...inc.history],
                }
              : inc
          ),
          activityLogs: appendLog(s, {
            module: "Incidents",
            action: status,
            recordId: id,
            previousValue: "Previous",
            updatedValue: status,
            reason: resolutionNotes ?? "Operational status update",
          }),
        }));
        broadcastSync();
      },

      submitExpenseRequest: (req) => {
        const s = get();
        const dup = s.expenseRequests.some(
          (e) =>
            e.committee === req.committee &&
            e.description.trim().toLowerCase() === req.description.trim().toLowerCase() &&
            e.requestedAmountINR === req.requestedAmountINR &&
            e.status !== "Rejected"
        );
        if (dup) {
          return {
            ok: false,
            message: "Duplicate expense blocked: an identical committee request already exists.",
          };
        }
        const newReq: ExpenseRequest = {
          ...req,
          id: `EXP-${Math.floor(310 + Math.random() * 680)}`,
          approvedAmountINR: 0,
          reviewedBy: null,
          reviewNote: "",
          submittedAt: nowIst(),
        };
        set((curr) => ({
          expenseRequests: [newReq, ...curr.expenseRequests],
          activityLogs: appendLog(curr, {
            module: "Expenses",
            action: `Submit (${newReq.status})`,
            recordId: newReq.id,
            previousValue: "New",
            updatedValue: `₹${newReq.requestedAmountINR}`,
            reason: `${newReq.committee}: ${newReq.description}`,
          }),
        }));
        broadcastSync();
        return { ok: true, message: `Expense ${newReq.id} saved (${newReq.status}) and synced to Admin Finance.` };
      },

      reviewExpenseRequest: (id, status, approvedAmountINR, reviewerName, note) => {
        const s = get();
        const req = s.expenseRequests.find((e) => e.id === id);
        if (!req) return { ok: false, message: "Expense request not found." };
        if (
          (status === "Approved" || status === "Paid") &&
          req.requestedBy.trim().toLowerCase() === reviewerName.trim().toLowerCase()
        ) {
          return {
            ok: false,
            message: "Self-approval blocked: a different authorized reviewer must approve this expense.",
          };
        }

        set((curr) => {
          const finId = `FIN-${id}`;
          const existsInFin = curr.financeEntries.some((f) => f.id === finId);
          const nextFinance =
            status === "Approved" || status === "Paid"
              ? existsInFin
                ? curr.financeEntries.map((f) =>
                    f.id === finId
                      ? {
                          ...f,
                          actualINR: status === "Paid" ? approvedAmountINR : f.actualINR,
                          status: status === "Paid" ? ("Paid" as const) : ("Confirmed" as const),
                          approved: true,
                        }
                      : f
                  )
                : [
                    {
                      id: finId,
                      kind: "expense" as const,
                      category: req.category,
                      label: `${req.description} (${req.committee})`,
                      plannedINR: req.requestedAmountINR,
                      actualINR: status === "Paid" ? approvedAmountINR : 0,
                      status: status === "Paid" ? ("Paid" as const) : ("Confirmed" as const),
                      date: new Date().toISOString().slice(0, 10),
                      invoiceRef: req.invoiceName ?? id,
                      approved: true,
                      sourceModule: "manual" as const,
                    },
                    ...curr.financeEntries,
                  ]
              : curr.financeEntries;

          return {
            expenseRequests: curr.expenseRequests.map((e) =>
              e.id === id
                ? {
                    ...e,
                    status,
                    approvedAmountINR: status === "Approved" || status === "Paid" ? approvedAmountINR : e.approvedAmountINR,
                    reviewedBy: reviewerName,
                    reviewNote: note,
                  }
                : e
            ),
            financeEntries: nextFinance,
            activityLogs: appendLog(curr, {
              module: "Finance",
              action: `Expense ${status}`,
              recordId: id,
              previousValue: req.status,
              updatedValue: `${status} · ₹${approvedAmountINR}`,
              reason: note || `Reviewed by ${reviewerName}`,
            }),
          };
        });
        broadcastSync();
        return { ok: true, message: `Expense ${id} marked ${status} (synced with Organizer & Admin Finance).` };
      },

      upsertScheduleItem: (item) => {
        set((s) => ({
          scheduleItems: s.scheduleItems.some((x) => x.id === item.id)
            ? s.scheduleItems.map((x) => (x.id === item.id ? item : x))
            : [...s.scheduleItems, item],
          activityLogs: appendLog(s, {
            module: "Schedule",
            action: "Activity Updated",
            recordId: item.id,
            previousValue: "Previous",
            updatedValue: `${item.title} (${item.status})`,
            reason: item.delayNote || item.changeRequest || "Schedule sync",
          }),
        }));
        broadcastSync();
      },

      updateOrganizerSettings: (patch) =>
        set((s) => ({ organizerSettings: { ...s.organizerSettings, ...patch } })),

      toggleOrganizerPermission: (role, action) =>
        set((s) => ({
          organizerPermissions: {
            ...s.organizerPermissions,
            [role]: {
              ...s.organizerPermissions[role],
              [action]: !s.organizerPermissions[role][action],
            },
          },
        })),

      // ================= Phase 10 Volunteer Actions =================
      updateVolunteerPreferences: (patch) =>
        set((s) => ({
          volunteerPreferences: { ...s.volunteerPreferences, ...patch },
        })),

      toggleVolunteerShiftCheckIn: () => {
        set((s) => {
          const nextIn = !s.volunteerPreferences.shiftCheckedIn;
          const activeId = s.volunteerPreferences.activeVolunteerId;
          return {
            volunteerPreferences: {
              ...s.volunteerPreferences,
              shiftCheckedIn: nextIn,
              shiftCheckedInAt: nextIn ? nowIst() : null,
            },
            volunteers: s.volunteers.map((v) =>
              v.id === activeId ? { ...v, present: nextIn } : v
            ),
            activityLogs: appendLog(s, {
              module: "Volunteer Portal",
              action: nextIn ? "Shift Check-In" : "Shift Check-Out",
              recordId: activeId,
              previousValue: nextIn ? "Off Shift" : "On Shift",
              updatedValue: nextIn ? "On Shift" : "Off Shift",
              reason: "Synced volunteer field presence",
            }),
          };
        });
        broadcastSync();
      },

      toggleVolunteerTaskCompleted: (id) => {
        set((s) => ({
          volunteers: s.volunteers.map((v) =>
            v.id === id ? { ...v, taskCompleted: !v.taskCompleted } : v
          ),
          activityLogs: appendLog(s, {
            module: "Volunteer Portal",
            action: "Duty Status Toggle",
            recordId: id,
            previousValue: "Previous",
            updatedValue: "Toggled",
            reason: "Volunteer updated duty completion",
          }),
        }));
        broadcastSync();
      },

      toggleVolunteerAcknowledge: (id) => {
        set((s) => ({
          volunteers: s.volunteers.map((v) =>
            v.id === id ? { ...v, acknowledged: !v.acknowledged } : v
          ),
          activityLogs: appendLog(s, {
            module: "Volunteer Portal",
            action: "Duty Acknowledged",
            recordId: id,
            previousValue: "Pending",
            updatedValue: "Acknowledged",
            reason: "Volunteer confirmed duty receipt",
          }),
        }));
        broadcastSync();
      },

      upsertSponsorBenefit: (b) => {
        set((s) => ({
          sponsorBenefits: s.sponsorBenefits.some((x) => x.id === b.id)
            ? s.sponsorBenefits.map((x) => (x.id === b.id ? b : x))
            : [b, ...s.sponsorBenefits],
          activityLogs: appendLog(s, {
            module: "Sponsors",
            action: "Benefit Saved",
            recordId: b.id,
            previousValue: "Benefit",
            updatedValue: `${b.partnerName} (${b.benefitType})`,
            reason: "Non-cash benefit record updated (excluded from cash revenue)",
          }),
        }));
        broadcastSync();
      },

      deleteSponsorBenefit: (id) => {
        set((s) => ({
          sponsorBenefits: s.sponsorBenefits.filter((x) => x.id !== id),
        }));
        broadcastSync();
      },

      updateJuryGovernance: (patch) => {
        set((s) => ({
          juryGovernance: { ...s.juryGovernance, ...patch },
          activityLogs: appendLog(s, {
            module: "Evaluation",
            action: "Jury Governance Updated",
            recordId: "JURY-GOV",
            previousValue: "Config",
            updatedValue: JSON.stringify(patch),
            reason: "Admin updated judge rubric/feedback/COI controls",
          }),
        }));
        broadcastSync();
      },

      createVolunteerSupportTicket: ({ subject, category, priority, reporterName }) => {
        const id = `VOL-TKT-${Math.floor(200 + Math.random() * 799)}`;
        set((s) => ({
          tickets: [
            {
              id,
              participantName: `${reporterName} (Crew)`,
              teamId: null,
              category,
              priority,
              assignedTo: "Operations Team",
              subject,
              status: "Open",
              createdAt: nowIst(),
              messages: [
                {
                  id: `vm-${Date.now()}`,
                  sender: "Participant",
                  text: subject,
                  sentAt: nowIst(),
                },
              ],
            },
            ...s.tickets,
          ],
          activityLogs: appendLog(s, {
            module: "Support",
            action: "Volunteer Ticket Created",
            recordId: id,
            previousValue: "None",
            updatedValue: "Open",
            reason: subject,
          }),
        }));
        broadcastSync();
      },

      markVolunteerAnnouncementRead: (annId) =>
        set((s) => ({
          volunteerPreferences: {
            ...s.volunteerPreferences,
            readAnnouncementIds: s.volunteerPreferences.readAnnouncementIds.includes(annId)
              ? s.volunteerPreferences.readAnnouncementIds
              : [...s.volunteerPreferences.readAnnouncementIds, annId],
          },
        })),
    }),
    {
      name: COMMAND_STORAGE_KEY,
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<CommandStoreState>;
        const defaults = createAdminSeedState();
        const seedN8nSponsor = defaults.sponsors.find((x) => x.id === "SPN-N8N-2027");
        const seedN8nBenefit = defaults.sponsorBenefits.find((x) => x.id === "BEN-N8N-2027");
        const existingSponsors = persisted.sponsors ?? defaults.sponsors;
        const mergedSponsors =
          seedN8nSponsor && !existingSponsors.some((x) => x.id === "SPN-N8N-2027" || x.companyName.toLowerCase() === "n8n")
            ? [seedN8nSponsor, ...existingSponsors]
            : existingSponsors;
        const existingBenefits = persisted.sponsorBenefits ?? defaults.sponsorBenefits;
        const mergedBenefits =
          seedN8nBenefit && !existingBenefits.some((x) => x.id === "BEN-N8N-2027" || x.partnerName.toLowerCase() === "n8n")
            ? [seedN8nBenefit, ...existingBenefits]
            : existingBenefits;
        return {
          ...currentState,
          ...persisted,
          sponsors: mergedSponsors,
          finaleRubric: persisted.finaleRubric ?? defaults.finaleRubric,
          coiDeclarations: persisted.coiDeclarations ?? defaults.coiDeclarations,
          judgePreferences: {
            ...defaults.judgePreferences,
            ...(persisted.judgePreferences ?? {}),
          },
          adminProfile: { ...defaults.adminProfile, ...(persisted.adminProfile ?? {}) },
          organizerProfile: { ...defaults.organizerProfile, ...(persisted.organizerProfile ?? {}) },
          committees: persisted.committees ?? defaults.committees,
          tasks: persisted.tasks ?? defaults.tasks,
          inventory: persisted.inventory ?? defaults.inventory,
          incidents: persisted.incidents ?? defaults.incidents,
          expenseRequests: persisted.expenseRequests ?? defaults.expenseRequests,
          scheduleItems: persisted.scheduleItems ?? defaults.scheduleItems,
          organizerPermissions: persisted.organizerPermissions ?? defaults.organizerPermissions,
          organizerSettings: {
            ...defaults.organizerSettings,
            ...(persisted.organizerSettings ?? {}),
          },
          volunteerPreferences: {
            ...defaults.volunteerPreferences,
            ...(persisted.volunteerPreferences ?? {}),
          },
          sponsorBenefits: mergedBenefits,
          juryGovernance: {
            ...defaults.juryGovernance,
            ...(persisted.juryGovernance ?? {}),
          },
        };
      },
    }
  )
);
