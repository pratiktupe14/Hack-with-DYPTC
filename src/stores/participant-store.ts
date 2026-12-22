"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { EVENT_CONFIG } from "@/config/event";
import { createScenarioState } from "@/data/participant-scenarios";
import type {
  DashboardFinalSubmission,
  DashboardIdeaSubmission,
  DashboardTeam,
  DemoScenarioId,
  LocalFileAttachment,
  ParticipantProfile,
  ParticipantSettings,
  ParticipantWorkspaceState,
  SupportTicket,
} from "@/types/participant";

const STORAGE_KEY = "hwd-2027-participant-demo-v1";

interface ParticipantActions {
  applyScenario: (scenario: DemoScenarioId) => void;
  resetDemoData: () => void;
  setMissionsReleasedPreview: (released: boolean) => void;
  setLoggedOutPreview: (loggedOut: boolean) => void;

  // Profile
  updateProfile: (patch: Partial<ParticipantProfile>) => void;

  // Team
  createTeam: (input: { name: string; description: string; track: string }) => void;
  joinTeamByCode: (code: string) => { ok: boolean; message: string };
  inviteTeamMember: (name: string, email: string) => { ok: boolean; message: string };
  removeTeamMember: (memberId: string) => void;
  transferLeadership: (memberId: string) => void;
  leaveTeam: () => void;
  respondToInvite: (inviteId: string, accept: boolean) => void;
  updateTeamDetails: (patch: Partial<Pick<DashboardTeam, "name" | "description" | "track">>) => void;

  // Registration
  updateRegistration: (patch: { selectedTrack?: string; notes?: string }) => void;
  submitRegistration: () => void;

  // Missions
  toggleBookmarkMission: (missionId: string) => void;
  selectMission: (missionId: string) => { ok: boolean; message: string };

  // Idea Submission
  saveIdeaDraft: (patch: Partial<DashboardIdeaSubmission>) => void;
  submitIdeaProposal: () => { ok: boolean; message: string };

  // Shortlisting & Payment
  initiateDemoPayment: () => void;
  failDemoPayment: () => void;
  requestDemoRefund: (reason: string) => void;

  // Grand Finale
  confirmFinaleParticipation: () => void;
  toggleFinaleChecklist: (key: string) => void;
  simulateCheckIn: () => void;

  // Final Submission
  saveFinalDraft: (patch: Partial<DashboardFinalSubmission>) => void;
  submitFinalProject: () => { ok: boolean; message: string };

  // Mentorship
  bookMentorshipSlot: (slotId: string, topic: string) => void;

  // Schedule
  toggleScheduleReminder: (itemId: string) => void;

  // Announcements
  toggleAnnouncementRead: (id: string) => void;
  markAllAnnouncementsRead: () => void;

  // Support
  createSupportTicket: (input: {
    category: SupportTicket["category"];
    priority: SupportTicket["priority"];
    subject: string;
    description: string;
    attachment: LocalFileAttachment | null;
  }) => void;
  replyToTicket: (ticketId: string, text: string) => void;
  closeTicket: (ticketId: string) => void;

  // Settings
  updateSettings: (patch: Partial<ParticipantSettings>) => void;
}

export type ParticipantStore = ParticipantWorkspaceState & ParticipantActions;

const nowIst = () =>
  `${new Date().toISOString().slice(0, 16).replace("T", " ")} IST`;

export const useParticipantStore = create<ParticipantStore>()(
  persist(
    (set, get) => ({
      ...createScenarioState("confirmed-finalist"),

      applyScenario: (scenario) => set(createScenarioState(scenario)),

      resetDemoData: () => {
        if (typeof window !== "undefined") {
          window.localStorage.removeItem(STORAGE_KEY);
        }
        set(createScenarioState("team-leader"));
      },

      setMissionsReleasedPreview: (released) => set({ missionsReleasedPreview: released }),
      setLoggedOutPreview: (loggedOut) => set({ loggedOutPreview: loggedOut }),

      updateProfile: (patch) =>
        set((state) => ({
          profile: { ...state.profile, ...patch },
        })),

      createTeam: ({ name, description, track }) =>
        set((state) => ({
          eventState: "Team Incomplete",
          team: {
            id: `DEMO-TEAM-${Math.floor(100 + Math.random() * 899)}`,
            name: name.trim(),
            inviteCode: `HWD-DEMO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
            description: description.trim(),
            track,
            createdAt: nowIst(),
            isLeader: true,
            members: [
              {
                id: "m-leader",
                name: state.profile.fullName || "Demo Leader",
                email: state.profile.email || "leader.demo@example.edu",
                college: state.profile.college || "College TBA",
                skills: state.profile.skills.slice(0, 4),
                role: "Leader",
                profileCompletion: 92,
                invitationStatus: "Active",
              },
            ],
          },
          registration: {
            ...state.registration,
            status: "Draft",
            selectedTrack: track,
          },
        })),

      joinTeamByCode: (code) => {
        const cleaned = code.trim().toUpperCase();
        if (!cleaned.startsWith("HWD")) {
          return {
            ok: false,
            message: "Use a demo invitation code starting with HWD (e.g., HWD-DEMO-901X).",
          };
        }
        set((state) => ({
          eventState: "Registered",
          team: {
            id: "DEMO-TEAM-901",
            name: "Joined Demo Squad",
            inviteCode: cleaned,
            description: "Demo team joined locally via invitation code preview.",
            track: "Agentic AI and Automation",
            createdAt: nowIst(),
            isLeader: false,
            members: [
              {
                id: "m-existing-leader",
                name: "Kavya Nair (Demo Leader)",
                email: "kavya.demo@example.edu",
                college: "Demo Institute of Technology",
                skills: ["Agentic AI", "Python"],
                role: "Leader",
                profileCompletion: 100,
                invitationStatus: "Active",
              },
              {
                id: "m-self",
                name: state.profile.fullName || "Demo Participant",
                email: state.profile.email || "participant.demo@example.edu",
                college: state.profile.college || "College TBA",
                skills: state.profile.skills.slice(0, 4),
                role: "Member",
                profileCompletion: 88,
                invitationStatus: "Active",
              },
            ],
          },
        }));
        return { ok: true, message: "Joined demo team locally (member permissions active)." };
      },

      inviteTeamMember: (name, email) => {
        const state = get();
        if (!state.team) return { ok: false, message: "Create a team first." };
        if (!state.team.isLeader) {
          return { ok: false, message: "Only the team leader can invite members." };
        }
        if (state.team.members.some((m) => m.email.toLowerCase() === email.toLowerCase())) {
          return { ok: false, message: "That email is already listed in your team." };
        }
        set({
          team: {
            ...state.team,
            members: [
              ...state.team.members,
              {
                id: `m-${Date.now()}`,
                name: name.trim(),
                email: email.trim(),
                college: state.profile.college || "Pending Confirmation",
                skills: [],
                role: "Member",
                profileCompletion: 25,
                invitationStatus: "Pending",
              },
            ],
          },
        });
        return { ok: true, message: "Simulated invitation recorded locally (no email sent)." };
      },

      removeTeamMember: (memberId) =>
        set((state) => {
          if (!state.team || !state.team.isLeader) return state;
          return {
            team: {
              ...state.team,
              members: state.team.members.filter((m) => m.id !== memberId),
            },
          };
        }),

      transferLeadership: (memberId) =>
        set((state) => {
          if (!state.team || !state.team.isLeader) return state;
          return {
            team: {
              ...state.team,
              isLeader: false,
              members: state.team.members.map((m) => ({
                ...m,
                role: m.id === memberId ? "Leader" : "Member",
              })),
            },
          };
        }),

      leaveTeam: () =>
        set({
          team: null,
          eventState: "Registration Pending",
          selectedMissionId: null,
        }),

      respondToInvite: (inviteId, accept) =>
        set((state) => {
          const invite = state.incomingInvites.find((i) => i.id === inviteId);
          const updated = state.incomingInvites.map((i) =>
            i.id === inviteId ? { ...i, status: accept ? ("Accepted" as const) : ("Declined" as const) } : i
          );
          if (!accept || !invite) return { incomingInvites: updated };
          return {
            incomingInvites: updated,
            eventState: "Registered",
            team: {
              id: invite.teamId,
              name: invite.teamName,
              inviteCode: "HWD-DEMO-882Q",
              description: "Joined via simulated incoming invitation.",
              track: "Agentic AI and Automation",
              createdAt: nowIst(),
              isLeader: false,
              members: [
                {
                  id: "m-inv-leader",
                  name: invite.invitedBy,
                  email: "inviter.demo@example.edu",
                  college: "Demo College",
                  skills: ["Architecture", "AI"],
                  role: "Leader",
                  profileCompletion: 100,
                  invitationStatus: "Active",
                },
                {
                  id: "m-inv-self",
                  name: state.profile.fullName || "Demo Participant",
                  email: state.profile.email || "participant.demo@example.edu",
                  college: state.profile.college || "College TBA",
                  skills: state.profile.skills,
                  role: "Member",
                  profileCompletion: 80,
                  invitationStatus: "Active",
                },
              ],
            },
          };
        }),

      updateTeamDetails: (patch) =>
        set((state) =>
          state.team && state.team.isLeader
            ? { team: { ...state.team, ...patch } }
            : state
        ),

      updateRegistration: (patch) =>
        set((state) => ({
          registration: { ...state.registration, ...patch },
        })),

      submitRegistration: () => {
        set((state) => ({
          eventState: "Registered",
          registration: {
            ...state.registration,
            status: "Submitted",
            submittedAt: nowIst(),
          },
        }));
        void import("./command-store").then(({ useCommandStore }) => {
          const teamId = get().team?.id ?? "DEMO-TEAM-407";
          useCommandStore.getState().updateTeamStatus(teamId, "Submitted", "Submitted from Participant Dashboard");
        });
      },

      toggleBookmarkMission: (missionId) =>
        set((state) => {
          const exists = state.bookmarkedMissionIds.includes(missionId);
          return {
            bookmarkedMissionIds: exists
              ? state.bookmarkedMissionIds.filter((id) => id !== missionId)
              : [...state.bookmarkedMissionIds, missionId],
          };
        }),

      selectMission: (missionId) => {
        const state = get();
        if (!state.team) {
          return { ok: false, message: "Create or join a team before selecting a mission." };
        }
        if (!state.team.isLeader) {
          return { ok: false, message: "Only the team leader can finalize problem statement selection." };
        }
        set({
          selectedMissionId: missionId,
          eventState: "Problem Selected",
          ideaSubmission: { ...state.ideaSubmission, problemId: missionId },
        });
        return { ok: true, message: `Selected ${missionId} locally for your demo team.` };
      },

      saveIdeaDraft: (patch) =>
        set((state) => ({
          ideaSubmission: {
            ...state.ideaSubmission,
            ...patch,
            lastSavedAt: nowIst(),
          },
        })),

      submitIdeaProposal: () => {
        const state = get();
        if (state.ideaSubmission.deadlineLocked) {
          return { ok: false, message: "Submission deadline lock is active." };
        }
        if (!state.ideaSubmission.title.trim()) {
          return { ok: false, message: "Enter a project title before submitting." };
        }
        const stamp = nowIst();
        const nextVer = state.ideaSubmission.history.length + 1;
        set({
          eventState: "Idea Submitted",
          ideaSubmission: {
            ...state.ideaSubmission,
            status: "Submitted",
            submittedAt: stamp,
            lastSavedAt: stamp,
            history: [
              {
                version: nextVer,
                submittedAt: stamp,
                title: state.ideaSubmission.title,
                status: "Submitted",
                note: "Simulated Round 1 submission (local demo only)",
              },
              ...state.ideaSubmission.history,
            ],
          },
        });
        return { ok: true, message: "Demo idea submission saved locally. No real server submission occurred." };
      },

      initiateDemoPayment: () =>
        set((state) => {
          if (state.shortlistState !== "shortlisted") return state;
          const stamp = nowIst();
          const rcpt = `DEMO-RCPT-${Math.floor(1000 + Math.random() * 8999)}`;
          const txnId = `DEMO-TXN-${Math.floor(10000 + Math.random() * 89999)}`;
          return {
            eventState: "Payment Completed",
            payment: {
              ...state.payment,
              state: "successful",
              amountINR: EVENT_CONFIG.fees.offlineAmountINR,
              receiptId: rcpt,
              paidAt: stamp,
              transactions: [
                {
                  id: txnId,
                  date: stamp,
                  amountINR: EVENT_CONFIG.fees.offlineAmountINR,
                  status: "successful",
                  methodLabel: "DEMO Simulation Only (Zero real money transferred)",
                  reference: `DEMO-REF-${Date.now().toString().slice(-6)}`,
                  isDemo: true,
                },
                ...state.payment.transactions,
              ],
            },
          };
        }),

      failDemoPayment: () =>
        set((state) => {
          const stamp = nowIst();
          return {
            payment: {
              ...state.payment,
              state: "failed",
              transactions: [
                {
                  id: `DEMO-TXN-FAIL-${Date.now().toString().slice(-4)}`,
                  date: stamp,
                  amountINR: EVENT_CONFIG.fees.offlineAmountINR,
                  status: "failed",
                  methodLabel: "DEMO Simulated Decline",
                  reference: "DEMO-ERR-SIMULATED",
                  isDemo: true,
                },
                ...state.payment.transactions,
              ],
            },
          };
        }),

      requestDemoRefund: (reason) =>
        set((state) => ({
          payment: {
            ...state.payment,
            state: "refund_requested",
            refundReason: reason.trim(),
          },
        })),

      confirmFinaleParticipation: () =>
        set((state) => ({
          eventState: "Finale Confirmed",
          finale: {
            ...state.finale,
            confirmed: true,
            confirmedAt: nowIst(),
          },
        })),

      toggleFinaleChecklist: (key) =>
        set((state) => ({
          finale: {
            ...state.finale,
            checklist: {
              ...state.finale.checklist,
              [key]: !state.finale.checklist[key],
            },
          },
        })),

      simulateCheckIn: () =>
        set((state) => ({
          eventState: "Checked In",
          finale: {
            ...state.finale,
            checkedIn: true,
            checkedInAt: nowIst(),
            assignedTable: state.finale.assignedTable ?? "TBA (Demo Pass Preview)",
          },
        })),

      saveFinalDraft: (patch) =>
        set((state) =>
          state.finalSubmission.locked
            ? state
            : {
                finalSubmission: {
                  ...state.finalSubmission,
                  ...patch,
                  lastSavedAt: nowIst(),
                },
              }
        ),

      submitFinalProject: () => {
        const state = get();
        if (state.finalSubmission.locked) {
          return { ok: false, message: "Final submission is already locked." };
        }
        if (!state.finalSubmission.title.trim()) {
          return { ok: false, message: "Provide a final project title first." };
        }
        const stamp = nowIst();
        set({
          eventState: "Final Submission Completed",
          finalSubmission: {
            ...state.finalSubmission,
            locked: true,
            submittedAt: stamp,
            lastSavedAt: stamp,
            history: [
              {
                version: state.finalSubmission.history.length + 1,
                submittedAt: stamp,
                title: state.finalSubmission.title,
                note: "Final Round 2 build locked (simulated demo)",
              },
              ...state.finalSubmission.history,
            ],
          },
        });
        return { ok: true, message: "Demo final project locked locally." };
      },

      bookMentorshipSlot: (slotId, topic) =>
        set((state) => {
          const target = state.mentorship.slots.find((s) => s.id === slotId);
          if (!target) return state;
          return {
            mentorship: {
              ...state.mentorship,
              slots: state.mentorship.slots.map((s) =>
                s.id === slotId ? { ...s, booked: true } : s
              ),
              sessions: [
                {
                  id: `sess-${Date.now()}`,
                  topic: topic.trim() || "Architecture & Evaluation Check-In",
                  slotLabel: `${target.dayLabel} · ${target.slotLabel}`,
                  status: "Requested",
                  feedback: null,
                  meetingLink: null,
                },
                ...state.mentorship.sessions,
              ],
            },
          };
        }),

      toggleScheduleReminder: (itemId) =>
        set((state) => ({
          scheduleReminders: state.scheduleReminders.includes(itemId)
            ? state.scheduleReminders.filter((id) => id !== itemId)
            : [...state.scheduleReminders, itemId],
        })),

      toggleAnnouncementRead: (id) =>
        set((state) => ({
          announcements: state.announcements.map((a) =>
            a.id === id ? { ...a, read: !a.read } : a
          ),
        })),

      markAllAnnouncementsRead: () =>
        set((state) => ({
          announcements: state.announcements.map((a) => ({ ...a, read: true })),
        })),

      createSupportTicket: ({ category, priority, subject, description, attachment }) => {
        set((state) => {
          const stamp = nowIst();
          const newTicket: SupportTicket = {
            id: `DEMO-TKT-${Math.floor(200 + Math.random() * 799)}`,
            category,
            priority,
            subject: subject.trim(),
            description: description.trim(),
            attachmentName: attachment?.name ?? null,
            status: "Open",
            createdAt: stamp,
            messages: [
              {
                id: `msg-${Date.now()}`,
                sender: "Participant",
                text: description.trim(),
                sentAt: stamp,
              },
            ],
          };
          return { supportTickets: [newTicket, ...state.supportTickets] };
        });
        void import("./command-store").then(({ useCommandStore }) => {
          const p = get();
          useCommandStore.setState((cs) => ({
            tickets: [
              {
                id: `DEMO-TKT-P-${Date.now().toString().slice(-4)}`,
                participantName: p.profile.fullName,
                teamId: p.team?.id ?? null,
                category,
                priority,
                assignedTo: "Help Desk",
                subject: subject.trim(),
                status: "Open",
                createdAt: nowIst(),
                messages: [{ id: `tm-${Date.now()}`, sender: "Participant", text: description.trim(), sentAt: nowIst() }],
              },
              ...cs.tickets,
            ],
          }));
        });
      },

      replyToTicket: (ticketId, text) =>
        set((state) => ({
          supportTickets: state.supportTickets.map((t) =>
            t.id === ticketId
              ? {
                  ...t,
                  messages: [
                    ...t.messages,
                    {
                      id: `msg-${Date.now()}`,
                      sender: "Participant",
                      text: text.trim(),
                      sentAt: nowIst(),
                    },
                  ],
                }
              : t
          ),
        })),

      closeTicket: (ticketId) =>
        set((state) => ({
          supportTickets: state.supportTickets.map((t) =>
            t.id === ticketId ? { ...t, status: "Closed" } : t
          ),
        })),

      updateSettings: (patch) =>
        set((state) => ({
          settings: { ...state.settings, ...patch },
        })),
    }),
    {
      name: STORAGE_KEY,
      skipHydration: false,
      partialize: (state) => ({
        activeScenario: state.activeScenario,
        eventState: state.eventState,
        missionsReleasedPreview: state.missionsReleasedPreview,
        profile: state.profile,
        team: state.team,
        incomingInvites: state.incomingInvites,
        registration: state.registration,
        selectedMissionId: state.selectedMissionId,
        bookmarkedMissionIds: state.bookmarkedMissionIds,
        ideaSubmission: state.ideaSubmission,
        shortlistState: state.shortlistState,
        shortlistNote: state.shortlistNote,
        payment: state.payment,
        finale: state.finale,
        finalSubmission: state.finalSubmission,
        mentorship: state.mentorship,
        announcements: state.announcements,
        certificates: state.certificates,
        supportTickets: state.supportTickets,
        scheduleReminders: state.scheduleReminders,
        settings: state.settings,
      }),
    }
  )
);
