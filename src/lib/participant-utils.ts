import type {
  DashboardCertificate,
  ParticipantProfile,
  ParticipantWorkspaceState,
  ProgressStageStatus,
} from "@/types/participant";

/**
 * Calculates profile completion percentage across meaningful fields.
 */
export function calculateProfileCompletion(profile: ParticipantProfile): number {
  const checks: boolean[] = [
    Boolean(profile.fullName.trim()),
    Boolean(profile.email.trim()),
    Boolean(profile.mobile.trim()),
    Boolean(profile.college.trim()),
    Boolean(profile.university.trim()),
    Boolean(profile.degree.trim()),
    Boolean(profile.department.trim()),
    Boolean(profile.academicYear.trim()),
    Boolean(profile.city.trim()),
    Boolean(profile.state.trim()),
    Boolean(profile.githubUrl.trim()),
    Boolean(profile.linkedinUrl.trim()),
    profile.skills.length > 0,
    Boolean(profile.emergencyContact.trim()),
  ];
  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
}

export interface ProgressStage {
  number: string;
  title: string;
  status: ProgressStageStatus;
  href: string;
  detail: string;
}

/**
 * Derives the 9 canonical progress stages dynamically from shared workspace state.
 */
export function deriveProgressStages(state: ParticipantWorkspaceState): ProgressStage[] {
  const completion = calculateProfileCompletion(state.profile);
  const profileDone = completion >= 80;
  const teamDone = Boolean(state.team) && state.registration.status !== "Draft";
  const missionDone = Boolean(state.selectedMissionId);
  const ideaSubmitted =
    state.ideaSubmission.status !== "Draft" && Boolean(state.ideaSubmission.submittedAt);
  const shortlisted = state.shortlistState === "shortlisted";
  const waitlisted = state.shortlistState === "waitlisted";
  const rejected = state.shortlistState === "not_shortlisted";
  const paymentDone = state.payment.state === "successful";
  const finaleConfirmed = state.finale.confirmed;
  const finalSubmitted = Boolean(state.finalSubmission.submittedAt);
  const certUnlocked = state.certificates.some((c) => c.unlocked);

  return [
    {
      number: "01",
      title: "Profile Completed",
      status: profileDone ? "Completed" : "Pending",
      href: "/dashboard/profile",
      detail: `${completion}% fields completed`,
    },
    {
      number: "02",
      title: "Team Registered",
      status:
        state.registration.status === "Rejected"
          ? "Rejected"
          : state.registration.status === "Under Review"
            ? "Under Review"
            : teamDone
              ? "Completed"
              : "Pending",
      href: state.team ? "/dashboard/registration" : "/dashboard/team",
      detail: state.team ? `${state.team.name} (${state.registration.status})` : "Create or join a team",
    },
    {
      number: "03",
      title: "Problem Statement Selected",
      status: missionDone ? "Completed" : state.team ? "Pending" : "Locked",
      href: "/dashboard/missions",
      detail: missionDone ? `Mission ID: ${state.selectedMissionId}` : "Selection required by leader",
    },
    {
      number: "04",
      title: "Idea Submitted",
      status:
        state.ideaSubmission.status === "Rejected"
          ? "Rejected"
          : state.ideaSubmission.status === "Under Review"
            ? "Under Review"
            : ideaSubmitted
              ? "Completed"
              : missionDone
                ? "Pending"
                : "Locked",
      href: "/dashboard/submissions",
      detail: state.ideaSubmission.status,
    },
    {
      number: "05",
      title: "Shortlisting Result",
      status: shortlisted
        ? "Completed"
        : waitlisted
          ? "Under Review"
          : rejected
            ? "Rejected"
            : ideaSubmitted
              ? "Under Review"
              : "Locked",
      href: "/dashboard/shortlisting",
      detail: shortlisted
        ? "Shortlisted for Grand Finale"
        : waitlisted
          ? "Waitlisted"
          : rejected
            ? "Not Selected"
            : "Awaiting evaluation",
    },
    {
      number: "06",
      title: "Payment Completed",
      status: rejected
        ? "Not Applicable"
        : paymentDone
          ? "Completed"
          : shortlisted
            ? "Pending"
            : "Locked",
      href: "/dashboard/payment",
      detail: rejected ? "Not required" : paymentDone ? "Demo payment recorded" : "Proposed ₹1,600 (shortlisted only)",
    },
    {
      number: "07",
      title: "Grand Finale Confirmed",
      status: rejected
        ? "Not Applicable"
        : finaleConfirmed
          ? "Completed"
          : paymentDone
            ? "Pending"
            : "Locked",
      href: "/dashboard/finale",
      detail: state.finale.checkedIn
        ? "Checked In (Demo)"
        : finaleConfirmed
          ? "Seat confirmed"
          : "19–20 February 2027",
    },
    {
      number: "08",
      title: "Final Project Submitted",
      status: rejected
        ? "Not Applicable"
        : finalSubmitted
          ? "Completed"
          : finaleConfirmed
            ? "Pending"
            : "Locked",
      href: "/dashboard/final-submission",
      detail: finalSubmitted ? "Locked & archived" : "Round 2 final build",
    },
    {
      number: "09",
      title: "Certificate Available",
      status: certUnlocked ? "Completed" : "Locked",
      href: "/dashboard/certificates",
      detail: certUnlocked ? "Demo certificate unlocked" : "Issued post event",
    },
  ];
}

/**
 * Generates a deterministic 21×21 demo QR matrix with genuine finder patterns.
 * Pure frontend, offline, zero external API calls. Clearly watermarked DEMO.
 */
export function buildDemoQrMatrix(seedText: string): boolean[][] {
  const size = 21;
  const matrix: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (row: number, col: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        matrix[row + r][col + c] = isBorder || isCenter;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619) >>> 0;
      matrix[r][c] = (hash & 1) === 1;
    }
  }

  return matrix;
}

/**
 * Generates a real downloadable minimal PDF (`%PDF-1.4`) containing a
 * watermarked DEMO certificate — pure TypeScript, zero external dependencies.
 */
export function buildDemoCertificatePdfBlob(
  cert: DashboardCertificate,
  recipientName: string,
  teamName: string
): Blob {
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

  const lines = [
    "BT",
    "/F2 26 Tf",
    "0.96 0.78 0.42 rg",
    "56 500 Td",
    "(HACK WITH DYPTC 2027 - AVENGERS EDITION) Tj",
    "ET",
    "BT",
    "/F2 14 Tf",
    "0 0.83 1 rg",
    "56 468 Td",
    `(${esc(`DEMO ${cert.type.toUpperCase()} CERTIFICATE — NOT AN OFFICIAL DOCUMENT`)}) Tj`,
    "ET",
    "BT",
    "/F1 13 Tf",
    "0.92 0.94 0.96 rg",
    "56 410 Td",
    "(This local frontend preview certifies that) Tj",
    "ET",
    "BT",
    "/F2 28 Tf",
    "1 1 1 rg",
    "56 368 Td",
    `(${esc(recipientName || "Demo Participant")}) Tj`,
    "ET",
    "BT",
    "/F1 13 Tf",
    "0.82 0.86 0.94 rg",
    "56 332 Td",
    `(${esc(`Team: ${teamName || "Demo Team"}  |  ${cert.awardNote}`)}) Tj`,
    "ET",
    "BT",
    "/F1 11 Tf",
    "0.72 0.76 0.86 rg",
    "56 265 Td",
    `(${esc(`Certificate ID: ${cert.certificateCode}   |   Issued: ${cert.issuedAt ?? "Pending"}`)}) Tj`,
    "ET",
    "BT",
    "/F1 11 Tf",
    "0.72 0.76 0.86 rg",
    "56 242 Td",
    "(Organizer: E-Cell DYPTC  |  D. Y. Patil Technical Campus, Talsande, Kolhapur) Tj",
    "ET",
    "BT",
    "/F2 46 Tf",
    "0.73 0.11 0.11 rg",
    "180 120 Td",
    "(DEMO ONLY) Tj",
    "ET",
  ].join("\n");

  const stream = `0.02 0.024 0.063 rg\n0 0 842 595 re f\n0 0.83 1 RG\n2 w\n28 28 786 539 re S\n1 0.79 0.42 RG\n0.75 w\n36 36 770 523 re S\n${lines}\n`;

  const objects: string[] = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
    `6 0 obj << /Length ${stream.length} >> stream\n${stream}endstream endobj`,
  ];

  let body = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(body.length);
    body += `${obj}\n`;
  }
  const xrefPos = body.length;
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    body += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new Blob([body], { type: "application/pdf" });
}

/**
 * Generates an `.ics` calendar file for confirmed Grand Finale dates ONLY
 * (19–20 February 2027 all-day event — zero fabricated start/end times).
 */
export function buildConfirmedEventIcsBlob(): Blob {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//E-Cell DYPTC//Hack With DYPTC 2027//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:hwd-2027-grand-finale@ecell-dyptc.demo",
    "DTSTAMP:20261222T000000Z",
    "DTSTART;VALUE=DATE:20270219",
    "DTEND;VALUE=DATE:20270221",
    "SUMMARY:Hack With DYPTC 2027 - Grand Finale (Exact Time TBA)",
    "LOCATION:D. Y. Patil Technical Campus, Talsande, Kolhapur, Maharashtra, India",
    "DESCRIPTION:28-Hour National-Level Agentic AI Hackathon (19-20 Feb 2027). Exact reporting and kickoff timings remain TBA.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return new Blob([ics], { type: "text/calendar;charset=utf-8" });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
