import { EVENT_CONFIG } from "@/config/event";
import type {
  DashboardAnnouncement,
  DashboardCertificate,
  DashboardMissionOption,
  DemoScenarioId,
  ParticipantWorkspaceState,
  ScheduleItem,
} from "@/types/participant";

/**
 * Fictional, clearly labeled DEMO mission briefs used ONLY inside the local
 * participant dashboard preview when `missionsReleasedPreview` is toggled on.
 * Public `/missions` stays strictly "Revealing Soon" with zero synthetic leaks.
 */
export const DEMO_DASHBOARD_MISSIONS: DashboardMissionOption[] = [
  {
    id: "DEMO-PS-01",
    code: "DEMO-AI-01",
    domain: "Agentic AI and Automation",
    difficulty: "Core",
    title: "Multi-Step Incident Triage Copilot (Demo Brief)",
    summary:
      "Synthetic preview brief: build an autonomous agent pipeline that correlates logs, proposes verified mitigations, and requests human approval before executing risky actions.",
    industryPartner: null,
    deliverables: [
      "Working multi-agent prototype repository",
      "Architecture diagram & tool-permission boundary notes",
      "Short walkthrough presentation deck (PDF/PPTX)",
    ],
    evaluationCriteria: [
      "Agentic Autonomy & Guardrails",
      "Technical Execution & Reliability",
      "Real-World Feasibility",
      "Presentation Clarity",
    ],
    resources: [
      { label: "Event Rules & AI Policy", url: "/rules" },
      { label: "Technology Tracks Overview", url: "/tracks" },
    ],
    isDemoOnly: true,
  },
  {
    id: "DEMO-PS-02",
    code: "DEMO-SEC-02",
    domain: "Cybersecurity",
    difficulty: "Advanced",
    title: "Autonomous Dependency Audit Agent (Demo Brief)",
    summary:
      "Synthetic preview brief: design a local reasoning agent that detects vulnerable package graphs, simulates patch compatibility, and drafts explainable remediation summaries.",
    industryPartner: null,
    deliverables: [
      "CLI or web prototype demonstrating live scan workflow",
      "Verification logs and false-positive mitigation notes",
      "Demo presentation deck",
    ],
    evaluationCriteria: [
      "Security Accuracy & Safety",
      "Autonomous Reasoning Loop",
      "Reproducibility",
      "Developer Experience",
    ],
    resources: [{ label: "Event Rules & Originality Policy", url: "/rules" }],
    isDemoOnly: true,
  },
  {
    id: "DEMO-PS-03",
    code: "DEMO-HC-03",
    domain: "Healthcare",
    difficulty: "Frontier",
    title: "Clinical Intake Scheduling Assistant (Demo Brief)",
    summary:
      "Synthetic preview brief: coordinate multi-constraint clinic scheduling using transparent human-in-the-loop agent workflows with strict privacy boundaries.",
    industryPartner: null,
    deliverables: [
      "Interactive intake simulation with synthetic data only",
      "Privacy-first design checklist",
      "Pitch presentation deck",
    ],
    evaluationCriteria: [
      "Safety & Human Oversight",
      "Usability",
      "Agent Orchestration Design",
      "Measurable Impact",
    ],
    resources: [{ label: "Draft Privacy Policy", url: "/privacy" }],
    isDemoOnly: true,
  },
  {
    id: "DEMO-PS-04",
    code: "DEMO-OPEN-04",
    domain: "Open Innovation",
    difficulty: "Core",
    title: "Campus Operations Agentic Assistant (Demo Brief)",
    summary:
      "Synthetic preview brief: automate student service routing, timetable inquiries, and facility feedback tracking with traceable citations.",
    industryPartner: null,
    deliverables: [
      "End-to-end demo application",
      "Architecture & prompt-safety documentation",
      "Submission presentation",
    ],
    evaluationCriteria: [
      "Originality",
      "Execution Quality",
      "Deployment Readiness",
      "Clarity",
    ],
    resources: [{ label: "Facilities Overview", url: "/facilities" }],
    isDemoOnly: true,
  },
];

export const DASHBOARD_SCHEDULE_ITEMS: ScheduleItem[] = [
  {
    id: "sch-reg",
    day: "Online Round",
    timeLabel: "Date TBA",
    title: "Online Preliminary Registration Window",
    category: "Deadline",
    description: "Proposed free Round 1 registration. Official dates pending announcement by E-Cell DYPTC.",
    confirmedDate: false,
  },
  {
    id: "sch-ps",
    day: "Online Round",
    timeLabel: "Date TBA",
    title: "Problem Statement Release",
    category: "Deadline",
    description: "Official challenge briefs published for registered teams once approved.",
    confirmedDate: false,
  },
  {
    id: "sch-sub",
    day: "Online Round",
    timeLabel: "Date TBA",
    title: "Round 1 Idea & PPT Submission Deadline",
    category: "Deadline",
    description: "Preliminary proposal, architecture summary, and presentation upload cutoff.",
    confirmedDate: false,
    upcoming: true,
  },
  {
    id: "sch-short",
    day: "Online Round",
    timeLabel: "Date TBA",
    title: "Shortlisted Teams Announcement & Payment Window",
    category: "Evaluation",
    description: "Selected teams receive Round 2 invitations and proposed ₹1,600 confirmation details.",
    confirmedDate: false,
  },
  {
    id: "sch-d1-open",
    day: "Day 1 — 19 Feb 2027",
    timeLabel: "Timing TBA (IST)",
    title: "Arrival, Check-In & Opening Ceremony",
    category: "Ceremony",
    description: "Campus verification using digital entry pass, welcome briefing, and inauguration.",
    confirmedDate: true,
    upcoming: true,
  },
  {
    id: "sch-d1-hack",
    day: "Day 1 — 19 Feb 2027",
    timeLabel: "Timing TBA (IST)",
    title: "28-Hour Hacking Sprint Commences",
    category: "Hacking",
    description: "Kickoff of autonomous Agentic AI build phase at D. Y. Patil Technical Campus.",
    confirmedDate: true,
  },
  {
    id: "sch-d1-mentor",
    day: "Day 1 — 19 Feb 2027",
    timeLabel: "Timing TBA (IST)",
    title: "Mentorship Checkpoint & Interim Review",
    category: "Mentorship",
    description: "Planned guidance checkpoints with 8 planned technical mentors.",
    confirmedDate: true,
  },
  {
    id: "sch-d1-culture",
    day: "Day 1 — 19 Feb 2027",
    timeLabel: "Timing TBA (IST)",
    title: "Optional Cultural & Networking Night",
    category: "Cultural",
    description: "Proposed community break activities subject to final campus approval.",
    confirmedDate: true,
  },
  {
    id: "sch-d2-eval",
    day: "Day 2 — 20 Feb 2027",
    timeLabel: "Timing TBA (IST)",
    title: "Final Project Submission & Jury Evaluations",
    category: "Evaluation",
    description: "Code freeze followed by live demos before the planned 12-member judging panel.",
    confirmedDate: true,
  },
  {
    id: "sch-d2-awards",
    day: "Day 2 — 20 Feb 2027",
    timeLabel: "Timing TBA (IST)",
    title: "Closing Ceremony & Prize Distribution",
    category: "Awards",
    description: "Valedictory session announcing proposed ₹1,20,000 cash award recipients.",
    confirmedDate: true,
  },
];

export const SCENARIO_META: Array<{ id: DemoScenarioId; label: string; summary: string }> = [
  { id: "new-participant", label: "New Participant", summary: "Fresh profile, no team yet" },
  { id: "team-leader", label: "Team Leader", summary: "Leads incomplete draft team" },
  { id: "team-member", label: "Team Member", summary: "Non-leader view (restricted actions)" },
  { id: "registered-team", label: "Registered Team", summary: "Submitted reg, mission pending" },
  { id: "submitted-team", label: "Submitted Team", summary: "Idea submitted, awaiting review" },
  { id: "shortlisted-team", label: "Shortlisted Team", summary: "Selected, payment unlocked" },
  { id: "waitlisted-team", label: "Waitlisted Team", summary: "Placed on Round 2 waitlist" },
  { id: "payment-pending", label: "Payment Pending", summary: "Shortlisted with pending invoice" },
  { id: "confirmed-finalist", label: "Confirmed Finalist", summary: "Paid, finale confirmed, mentor assigned" },
  { id: "completed-participant", label: "Completed Participant", summary: "Checked in, final build submitted, cert ready" },
];

const DEFAULT_ANNOUNCEMENTS: DashboardAnnouncement[] = [
  {
    id: "ann-1",
    title: "Welcome to the Demo Participant Command Centre",
    body: "All data shown here is local frontend demonstration state. No real Supabase auth, payments, or email notifications are active yet.",
    category: "Important",
    createdAt: "2026-12-22 10:00 IST",
    read: false,
    isDemo: true,
  },
  {
    id: "ann-2",
    title: "Grand Finale Dates Confirmed: 19–20 February 2027",
    body: "The 28-hour offline Grand Finale will take place at D. Y. Patil Technical Campus, Talsande, Kolhapur. Exact reporting timings remain TBA.",
    category: "General",
    createdAt: "2026-12-21 16:30 IST",
    read: false,
    isDemo: true,
  },
  {
    id: "ann-3",
    title: "Team Size Rules Pending Institutional Confirmation",
    body: "Current demo team capacity uses configurable frontend defaults only. Official min/max limits will be enforced once finalized by E-Cell DYPTC.",
    category: "Team",
    createdAt: "2026-12-20 12:15 IST",
    read: true,
    isDemo: true,
  },
  {
    id: "ann-4",
    title: "No Hostel Accommodation On Campus",
    body: "Shortlisted finalists receive access to designated resting areas with mattresses inside the venue during the 28-hour sprint.",
    category: "General",
    createdAt: "2026-12-19 09:45 IST",
    read: true,
    isDemo: true,
  },
];

function createCertificates(mode: "locked" | "finalist" | "completed"): DashboardCertificate[] {
  return [
    {
      id: "cert-part",
      certificateCode: "DEMO-CERT-PART-001",
      type: "Participation",
      title: "Certificate of Participation (Demo)",
      unlocked: mode === "completed",
      issuedAt: mode === "completed" ? "2027-02-20" : null,
      awardNote: "Participated in Hack With DYPTC 2027 (Simulated Preview)",
    },
    {
      id: "cert-fin",
      certificateCode: "DEMO-CERT-FIN-001",
      type: "Finalist",
      title: "Grand Finale Finalist Certificate (Demo)",
      unlocked: mode === "completed" || mode === "finalist",
      issuedAt: mode === "completed" ? "2027-02-20" : mode === "finalist" ? "2027-02-19" : null,
      awardNote: "Qualified for Offline Grand Finale (Simulated Preview)",
    },
    {
      id: "cert-win",
      certificateCode: "DEMO-CERT-WIN-001",
      type: "Winner",
      title: "Winner Award Certificate (Demo)",
      unlocked: false,
      issuedAt: null,
      awardNote: "Locked until official results are announced",
    },
    {
      id: "cert-spec",
      certificateCode: "DEMO-CERT-SPEC-001",
      type: "Special Award",
      title: "Best Innovation Special Award (Demo)",
      unlocked: false,
      issuedAt: null,
      awardNote: "Locked until official results are announced",
    },
  ];
}

function baseState(scenario: DemoScenarioId): ParticipantWorkspaceState {
  return {
    activeScenario: scenario,
    eventState: "Registration Pending",
    loggedOutPreview: false,
    missionsReleasedPreview: true,
    profile: {
      participantId: "DEMO-PART-2027-014",
      avatarDataUrl: null,
      fullName: "Aarav Kulkarni",
      email: "aarav.demo@example.edu",
      mobile: "9000000001",
      college: "D. Y. Patil Technical Campus (Demo)",
      university: "Shivaji University (Demo)",
      degree: "B.Tech",
      department: "Computer Science & AI",
      academicYear: "Third Year",
      city: "Kolhapur",
      state: "Maharashtra",
      githubUrl: "https://github.com/demo-participant",
      linkedinUrl: "https://linkedin.com/in/demo-participant",
      skills: ["TypeScript", "Python", "Agentic AI", "Next.js"],
      dietaryPreference: "Vegetarian",
      emergencyContact: "Demo Contact — 9000000099",
    },
    team: {
      id: "DEMO-TEAM-407",
      name: "Sentinel Agents (Demo)",
      inviteCode: "HWD-DEMO-407A",
      description: "Building autonomous multi-agent developer workflows with explicit human-in-the-loop safety checks.",
      track: "Agentic AI and Automation",
      createdAt: "2026-12-20",
      isLeader: true,
      members: [
        {
          id: "m-1",
          name: "Aarav Kulkarni",
          email: "aarav.demo@example.edu",
          college: "D. Y. Patil Technical Campus (Demo)",
          skills: ["Agentic AI", "Next.js", "Python"],
          role: "Leader",
          profileCompletion: 100,
          invitationStatus: "Active",
        },
        {
          id: "m-2",
          name: "Sneha Patil (Demo)",
          email: "sneha.demo@example.edu",
          college: "D. Y. Patil Technical Campus (Demo)",
          skills: ["UI/UX", "React", "TypeScript"],
          role: "Member",
          profileCompletion: 86,
          invitationStatus: "Active",
        },
        {
          id: "m-3",
          name: "Rohan Deshmukh (Demo)",
          email: "rohan.demo@example.edu",
          college: "D. Y. Patil Technical Campus (Demo)",
          skills: ["Backend", "Evaluation", "Security"],
          role: "Member",
          profileCompletion: 79,
          invitationStatus: "Pending",
        },
      ],
    },
    incomingInvites: [
      {
        id: "inv-demo-1",
        teamId: "DEMO-TEAM-882",
        teamName: "Quantum Ops (Demo)",
        invitedBy: "Meera Joshi (Demo)",
        sentAt: "2026-12-21",
        status: "Pending",
      },
    ],
    registration: {
      registrationId: "DEMO-REG-2027-0407",
      status: "Draft",
      submittedAt: null,
      selectedTrack: "Agentic AI and Automation",
      notes: "Synthetic frontend record — team size rules remain pending confirmation.",
      reviewFeedback: null,
    },
    selectedMissionId: null,
    bookmarkedMissionIds: ["DEMO-PS-01"],
    ideaSubmission: {
      status: "Draft",
      title: "",
      problemId: null,
      problemUnderstanding: "",
      proposedSolution: "",
      innovation: "",
      agenticArchitecture: "",
      techStack: ["Python", "Next.js", "Zod"],
      feasibility: "",
      expectedImpact: "",
      githubUrl: "",
      demoVideoUrl: "",
      presentationFile: null,
      additionalFiles: [],
      lastSavedAt: null,
      submittedAt: null,
      deadlineLocked: false,
      history: [],
    },
    shortlistState: "pending",
    shortlistNote: null,
    payment: {
      state: "not_eligible",
      amountINR: EVENT_CONFIG.fees.offlineAmountINR,
      receiptId: null,
      paidAt: null,
      refundReason: null,
      transactions: [],
    },
    finale: {
      confirmed: false,
      confirmedAt: null,
      checkedIn: false,
      checkedInAt: null,
      assignedTable: null,
      reportingTimeLabel: "TBA — exact reporting time pending approval",
      checklist: {
        idCard: false,
        laptopChargers: false,
        collegeId: false,
        codeRepo: false,
        travelPlan: false,
      },
    },
    finalSubmission: {
      locked: false,
      submittedAt: null,
      lastSavedAt: null,
      title: "",
      description: "",
      githubUrl: "",
      liveUrl: "",
      demoVideoUrl: "",
      presentationFile: null,
      architectureDiagram: null,
      documentationFile: null,
      techStack: ["Python", "TypeScript", "Next.js"],
      agenticImplementation: "",
      teamContributions: "",
      history: [],
    },
    mentorship: {
      allocated: false,
      mentorName: null,
      mentorRole: null,
      expertise: [],
      slots: [
        { id: "slot-1", dayLabel: "Day 1 — 19 Feb", slotLabel: "Slot A (Timing TBA)", mode: "Campus Booth", booked: false },
        { id: "slot-2", dayLabel: "Day 1 — 19 Feb", slotLabel: "Slot B (Timing TBA)", mode: "Campus Booth", booked: false },
        { id: "slot-3", dayLabel: "Day 2 — 20 Feb", slotLabel: "Slot C (Timing TBA)", mode: "Online", booked: false },
      ],
      sessions: [],
    },
    announcements: DEFAULT_ANNOUNCEMENTS,
    certificates: createCertificates("locked"),
    supportTickets: [
      {
        id: "DEMO-TKT-101",
        category: "Logistics",
        priority: "Normal",
        subject: "Vathar college bus confirmation query (Demo)",
        description: "Will exact pickup timings from Vathar be posted inside the dashboard once finalized?",
        attachmentName: null,
        status: "In Progress",
        createdAt: "2026-12-21 14:20 IST",
        messages: [
          {
            id: "msg-1",
            sender: "Participant",
            text: "Will exact pickup timings from Vathar be posted inside the dashboard once finalized?",
            sentAt: "2026-12-21 14:20 IST",
          },
          {
            id: "msg-2",
            sender: "Help Desk (Demo)",
            text: "Yes — demo reply only. Official Vathar pickup schedules will appear under /travel and /dashboard/finale once approved.",
            sentAt: "2026-12-21 15:05 IST",
          },
        ],
      },
    ],
    scheduleReminders: ["sch-d1-open"],
    settings: {
      emailUpdates: true,
      submissionReminders: true,
      paymentAlerts: true,
      announcementPopups: true,
      reducedMotionPreferred: false,
      profileVisibility: "mentors-judges",
      twoFactorHintEnabled: false,
      timezone: "Asia/Kolkata",
      activeSessionLabel: "Local Browser Demo Session (No Server Token)",
    },
  };
}

export function createScenarioState(scenario: DemoScenarioId): ParticipantWorkspaceState {
  const s = baseState(scenario);

  switch (scenario) {
    case "new-participant":
      s.eventState = "Registration Pending";
      s.team = null;
      s.profile = {
        ...s.profile,
        college: "",
        university: "",
        githubUrl: "",
        linkedinUrl: "",
        skills: [],
        emergencyContact: "",
      };
      return s;

    case "team-leader":
      s.eventState = "Team Incomplete";
      return s;

    case "team-member":
      s.eventState = "Registered";
      if (s.team) {
        s.team.isLeader = false;
        s.team.members[0].role = "Member";
        s.team.members[1].role = "Leader";
      }
      s.registration.status = "Submitted";
      s.registration.submittedAt = "2026-12-21 11:00 IST";
      s.selectedMissionId = "DEMO-PS-01";
      return s;

    case "registered-team":
      s.eventState = "Team Complete";
      s.registration.status = "Approved";
      s.registration.submittedAt = "2026-12-20 18:10 IST";
      if (s.team) s.team.members[2].invitationStatus = "Active";
      return s;

    case "submitted-team":
      s.eventState = "Idea Submitted";
      s.registration.status = "Approved";
      s.registration.submittedAt = "2026-12-20 18:10 IST";
      if (s.team) s.team.members[2].invitationStatus = "Active";
      s.selectedMissionId = "DEMO-PS-01";
      s.ideaSubmission = {
        ...s.ideaSubmission,
        status: "Under Review",
        title: "Sentinel Incident Triage Agent (Demo)",
        problemId: "DEMO-PS-01",
        problemUnderstanding: "Distributed logs overwhelm student ops teams during live outages.",
        proposedSolution: "Multi-agent planner-verifier pipeline producing human-approved runbooks.",
        innovation: "Explicit dry-run simulation sandbox before proposing remediation commands.",
        agenticArchitecture: "Observer -> Correlator -> Verifier -> Human Approval Gate.",
        feasibility: "Runs locally against structured JSON telemetry fixtures.",
        expectedImpact: "Reduces triage time while keeping humans strictly in control.",
        githubUrl: "https://github.com/demo-team/sentinel-agent",
        presentationFile: {
          name: "sentinel-agents-round1-demo.pdf",
          sizeBytes: 1843200,
          type: "application/pdf",
          updatedAt: "2026-12-21 19:00 IST",
        },
        submittedAt: "2026-12-21 19:05 IST",
        lastSavedAt: "2026-12-21 19:05 IST",
        history: [
          {
            version: 1,
            submittedAt: "2026-12-21 19:05 IST",
            title: "Sentinel Incident Triage Agent (Demo)",
            status: "Under Review",
            note: "Initial simulated Round 1 submission",
          },
        ],
      };
      return s;

    case "waitlisted-team": {
      const sub = createScenarioState("submitted-team");
      sub.activeScenario = "waitlisted-team";
      sub.eventState = "Waitlisted";
      sub.shortlistState = "waitlisted";
      sub.shortlistNote = "Demo waitlist status — seats open only if confirmed finalists withdraw.";
      sub.payment.state = "not_eligible";
      return sub;
    }

    case "shortlisted-team":
    case "payment-pending": {
      const sub = createScenarioState("submitted-team");
      sub.activeScenario = scenario;
      sub.eventState = scenario === "payment-pending" ? "Payment Pending" : "Shortlisted";
      sub.ideaSubmission.status = "Accepted";
      sub.shortlistState = "shortlisted";
      sub.shortlistNote = "Demo shortlist selection — official evaluation scores are never fabricated.";
      sub.payment = {
        state: "pending",
        amountINR: EVENT_CONFIG.fees.offlineAmountINR,
        receiptId: null,
        paidAt: null,
        refundReason: null,
        transactions: [],
      };
      sub.announcements = [
        {
          id: "ann-short-1",
          title: "Shortlisting Status Updated (DEMO)",
          body: "Your demo team is shortlisted for the Grand Finale. Complete the simulated ₹1,600 fee confirmation in Payment Management.",
          category: "Payment",
          createdAt: "2026-12-22 09:30 IST",
          read: false,
          isDemo: true,
        },
        ...sub.announcements,
      ];
      return sub;
    }

    case "confirmed-finalist": {
      const st = createScenarioState("shortlisted-team");
      st.activeScenario = "confirmed-finalist";
      st.eventState = "Finale Confirmed";
      st.payment = {
        state: "successful",
        amountINR: EVENT_CONFIG.fees.offlineAmountINR,
        receiptId: "DEMO-RCPT-2027-407",
        paidAt: "2026-12-22 10:15 IST",
        refundReason: null,
        transactions: [
          {
            id: "DEMO-TXN-9001",
            date: "2026-12-22 10:15 IST",
            amountINR: EVENT_CONFIG.fees.offlineAmountINR,
            status: "successful",
            methodLabel: "DEMO Simulated Confirmation (No real charge)",
            reference: "DEMO-REF-HWD407",
            isDemo: true,
          },
        ],
      };
      st.finale = {
        ...st.finale,
        confirmed: true,
        confirmedAt: "2026-12-22 10:20 IST",
        checklist: {
          idCard: true,
          laptopChargers: true,
          collegeId: true,
          codeRepo: true,
          travelPlan: false,
        },
      };
      st.mentorship = {
        allocated: true,
        mentorName: "Assigned Mentor (Pending Real Profile)",
        mentorRole: "Planned Technical Mentor Slot",
        expertise: ["Agentic Workflows", "System Evaluation", "Architecture Safety"],
        slots: [
          { id: "slot-1", dayLabel: "Day 1 — 19 Feb", slotLabel: "Slot A (Timing TBA)", mode: "Campus Booth", booked: true },
          { id: "slot-2", dayLabel: "Day 1 — 19 Feb", slotLabel: "Slot B (Timing TBA)", mode: "Campus Booth", booked: false },
          { id: "slot-3", dayLabel: "Day 2 — 20 Feb", slotLabel: "Slot C (Timing TBA)", mode: "Online", booked: false },
        ],
        sessions: [
          {
            id: "sess-1",
            topic: "Guardrails & tool-use reliability check",
            slotLabel: "Day 1 — Slot A (Timing TBA)",
            status: "Scheduled",
            feedback: null,
            meetingLink: null,
          },
        ],
      };
      st.certificates = createCertificates("finalist");
      return st;
    }

    case "completed-participant": {
      const cf = createScenarioState("confirmed-finalist");
      cf.activeScenario = "completed-participant";
      cf.eventState = "Event Completed";
      cf.finale.checkedIn = true;
      cf.finale.checkedInAt = "2027-02-19 (Demo Check-In)";
      cf.finalSubmission = {
        locked: true,
        submittedAt: "2027-02-20 (Demo Final Build)",
        lastSavedAt: "2027-02-20 (Demo Final Build)",
        title: "Sentinel Incident Triage Agent v2 (Demo)",
        description: "Completed 28-hour prototype demonstrating verified autonomous log triage.",
        githubUrl: "https://github.com/demo-team/sentinel-agent",
        liveUrl: "https://demo-sentinel.example.com",
        demoVideoUrl: "https://example.com/demo-walkthrough",
        presentationFile: {
          name: "sentinel-final-deck-demo.pdf",
          sizeBytes: 2457600,
          type: "application/pdf",
          updatedAt: "2027-02-20",
        },
        architectureDiagram: {
          name: "sentinel-architecture-demo.png",
          sizeBytes: 612400,
          type: "image/png",
          updatedAt: "2027-02-20",
        },
        documentationFile: null,
        techStack: ["Python", "TypeScript", "Next.js", "LangGraph (Demo)"],
        agenticImplementation: "Multi-stage planner/verifier loop with explicit human sign-off for destructive steps.",
        teamContributions: "Member 1: Agent core; Member 2: UI/UX command dashboard; Member 3: Evaluation harness.",
        history: [
          {
            version: 1,
            submittedAt: "2027-02-20 (Demo Final Build)",
            title: "Sentinel Incident Triage Agent v2 (Demo)",
            note: "Locked final Round 2 submission (simulated)",
          },
        ],
      };
      cf.certificates = createCertificates("completed");
      return cf;
    }
  }
}
