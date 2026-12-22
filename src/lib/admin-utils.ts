import JSZip from "jszip";
import jsQR from "jsqr";
import QRCode from "qrcode";
import type {
  AdminCertificate,
  CommandStoreState,
} from "@/types/admin";
import { buildDemoCertificatePdfBlob, triggerBlobDownload } from "./participant-utils";

export const DEMO_TOTAL_TABLES = 60;

/**
 * Protects CSV / spreadsheet exports against formula injection (`=`, `+`, `-`, `@`, `\t`, `\r`).
 */
export function neutralizeFormulaCell(raw: unknown): string {
  const s = String(raw ?? "");
  const trimmed = s.replace(/\r?\n/g, " ");
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

function escapeCsvCell(raw: unknown): string {
  const safe = neutralizeFormulaCell(raw);
  if (safe.includes(",") || safe.includes('"')) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function exportRowsToCsv(
  filename: string,
  headers: string[],
  rows: Array<Array<unknown>>
): void {
  const lines = [
    headers.map(escapeCsvCell).join(","),
    ...rows.map((r) => r.map(escapeCsvCell).join(",")),
  ];
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], {
    type: "text/csv;charset=utf-8",
  });
  triggerBlobDownload(blob, filename.endsWith(".csv") ? filename : `${filename}.csv`);
}

/**
 * Exports formula-safe Excel-compatible SpreadsheetML (`.xls`) file opened
 * natively by Microsoft Excel, LibreOffice Calc, and Google Sheets.
 */
export function exportRowsToExcelXml(
  filename: string,
  sheetName: string,
  headers: string[],
  rows: Array<Array<unknown>>
): void {
  const xmlEsc = (val: unknown) =>
    neutralizeFormulaCell(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const headerXml = headers
    .map((h) => `<Cell><Data ss:Type="String">${xmlEsc(h)}</Data></Cell>`)
    .join("");
  const rowsXml = rows
    .map(
      (r) =>
        `<Row>${r
          .map((c) => {
            const isNum = typeof c === "number" && Number.isFinite(c);
            return isNum
              ? `<Cell><Data ss:Type="Number">${c}</Data></Cell>`
              : `<Cell><Data ss:Type="String">${xmlEsc(c)}</Data></Cell>`;
          })
          .join("")}</Row>`
    )
    .join("");

  const xml = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Worksheet ss:Name="${xmlEsc(sheetName.slice(0, 30))}">
  <Table>
   <Row>${headerXml}</Row>
   ${rowsXml}
  </Table>
 </Worksheet>
</Workbook>`;

  const blob = new Blob([xml], { type: "application/vnd.ms-excel;charset=utf-8" });
  triggerBlobDownload(blob, filename.endsWith(".xls") ? filename : `${filename}.xls`);
}

export function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!user || !domain) return "***";
  if (user.length <= 2) return `${user[0] ?? "*"}*@${domain}`;
  return `${user.slice(0, 2)}${"*".repeat(Math.min(4, user.length - 2))}@${domain}`;
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 4) return "****";
  return `${"*".repeat(Math.max(2, digits.length - 4))}${digits.slice(-4)}`;
}

/**
 * Generates an ISO/IEC 18004 standards-compliant decodable QR Data URL locally.
 */
export async function generateQrDataUrl(text: string, size = 256): Promise<string> {
  return QRCode.toDataURL(text, {
    width: size,
    margin: 2,
    errorCorrectionLevel: "M",
    color: {
      dark: "#050610",
      light: "#FFFFFF",
    },
  });
}

/**
 * Decodes an uploaded image File containing a standards-compliant QR code via jsQR.
 */
export async function decodeQrFromImageFile(file: File): Promise<string | null> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read QR image file"));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Invalid image data"));
    el.src = dataUrl;
  });

  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const result = jsQR(imageData.data, imageData.width, imageData.height);
  return result?.data ?? null;
}

/**
 * Bundles multiple watermarked DEMO PDF certificates into a single real `.zip`.
 */
export async function downloadCertificatesZip(
  certs: AdminCertificate[],
  filename = "HWD2027-DEMO-Certificates.zip"
): Promise<number> {
  const zip = new JSZip();
  const valid = certs.filter((c) => !c.revoked && Boolean(c.issuedAt));
  for (const c of valid) {
    const blob = buildDemoCertificatePdfBlob(
      {
        id: c.id,
        certificateCode: c.code,
        type:
          c.category === "Winner"
            ? "Winner"
            : c.category === "Finalist"
              ? "Finalist"
              : c.category === "Special award"
                ? "Special Award"
                : "Participation",
        title: `${c.category} Certificate (Demo)`,
        unlocked: true,
        issuedAt: c.issuedAt,
        awardNote: `Demo ${c.category} Certificate — NOT OFFICIAL`,
      },
      c.recipientName,
      c.teamName
    );
    zip.file(`${c.code}.pdf`, await blob.arrayBuffer());
  }
  const zipBlob = await zip.generateAsync({ type: "blob" });
  triggerBlobDownload(zipBlob, filename);
  return valid.length;
}

/**
 * Derives ALL dynamic KPIs and chart series straight from shared store arrays —
 * zero hardcoded analytics detached from records.
 */
export function deriveAdminAnalytics(state: CommandStoreState) {
  const totalRegistrations = state.registrations.length;
  const totalTeams = state.teams.length;
  const individualParticipants = state.participants.length;
  const completedRegistrations = state.registrations.filter(
    (r) => r.status === "Approved" || r.status === "Submitted"
  ).length;
  const pendingApprovals = state.registrations.filter(
    (r) => r.status === "Draft" || r.status === "Under Review" || r.status === "Changes Requested"
  ).length;
  const onlineSubmissions = state.submissions.length;
  const evaluatedSubmissionIds = new Set(state.evaluations.map((e) => e.submissionId));
  const evaluatedSubmissions = evaluatedSubmissionIds.size;
  const shortlistedTeams = state.teams.filter((t) => t.shortlistStatus === "Shortlisted").length;
  const confirmedFinalists = state.teams.filter((t) => t.finaleConfirmed).length;
  const paidTeams = state.payments.filter((p) => p.status === "successful").length;

  // Finance derived cleanly WITHOUT double counting payments or sponsorships
  const registrationRevenue = state.payments
    .filter((p) => p.status === "successful")
    .reduce((sum, p) => sum + p.amountINR, 0);
  const sponsorshipReceived = state.sponsors
    .filter((s) => s.stage === "Received" || s.receivedAmountINR > 0)
    .reduce((sum, s) => sum + s.receivedAmountINR, 0);
  const manualIncome = state.financeEntries
    .filter((f) => f.kind === "income")
    .reduce((sum, f) => sum + f.actualINR, 0);
  const totalExpenses = state.financeEntries
    .filter((f) => f.kind === "expense")
    .reduce((sum, f) => sum + f.actualINR, 0);
  const plannedBudget = state.financeEntries
    .filter((f) => f.kind === "expense")
    .reduce((sum, f) => sum + f.plannedINR, 0);
  const totalCashRevenue = registrationRevenue + sponsorshipReceived + manualIncome;
  const remainingBudget = totalCashRevenue - totalExpenses;

  const assignedJudges = state.judges.filter((j) => j.active).length;
  const assignedMentors = state.mentors.length;
  const activeVolunteers = state.volunteers.filter((v) => v.present).length;
  const openTickets = state.tickets.filter((t) => t.status !== "Closed" && t.status !== "Resolved").length;
  const offlineAttendance = state.participants.filter((p) => p.checkedIn).length;

  // Chart datasets
  const byDate = new Map<string, number>();
  for (const r of state.registrations) {
    const day = r.registeredAt.slice(0, 10);
    byDate.set(day, (byDate.get(day) ?? 0) + 1);
  }
  const sortedDays = Array.from(byDate.keys()).sort();
  let cumulative = 0;
  const registrationTrends = sortedDays.map((day) => {
    const count = byDate.get(day) ?? 0;
    cumulative += count;
    return { date: day.slice(5), daily: count, cumulative };
  });

  const collegeMap = new Map<string, number>();
  const stateMap = new Map<string, number>();
  for (const p of state.participants) {
    collegeMap.set(p.college, (collegeMap.get(p.college) ?? 0) + 1);
    stateMap.set(p.state, (stateMap.get(p.state) ?? 0) + 1);
  }

  const missionMap = new Map<string, number>();
  for (const m of state.missions) missionMap.set(m.code, 0);
  for (const t of state.teams) {
    const m = state.missions.find((x) => x.id === t.selectedMissionId);
    if (m) missionMap.set(m.code, (missionMap.get(m.code) ?? 0) + 1);
  }

  const domainMap = new Map<string, number>();
  for (const t of state.teams) {
    const tr = state.tracks.find((x) => x.id === t.trackId)?.name ?? "Other";
    domainMap.set(tr, (domainMap.get(tr) ?? 0) + 1);
  }

  const submissionBreakdown = [
    { name: "Draft", count: state.submissions.filter((s) => s.status === "Draft").length },
    { name: "Submitted", count: state.submissions.filter((s) => s.status === "Submitted").length },
    { name: "Under Review", count: state.submissions.filter((s) => s.status === "Under Review").length },
    { name: "Accepted", count: state.submissions.filter((s) => s.status === "Accepted").length },
    { name: "Changes", count: state.submissions.filter((s) => s.status === "Changes Requested").length },
  ];

  const evaluationProgress = [
    { name: "Evaluated", value: evaluatedSubmissions },
    { name: "Pending", value: Math.max(0, onlineSubmissions - evaluatedSubmissions) },
  ];

  const funnel = [
    { stage: "Registered", count: totalTeams },
    { stage: "Submitted", count: onlineSubmissions },
    { stage: "Evaluated", count: evaluatedSubmissions },
    { stage: "Shortlisted", count: shortlistedTeams },
    { stage: "Paid", count: paidTeams },
    { stage: "Confirmed", count: confirmedFinalists },
  ];

  const paymentSummary = [
    { name: "Paid", amount: state.payments.filter((p) => p.status === "successful").reduce((a, b) => a + b.amountINR, 0) },
    { name: "Pending", amount: state.payments.filter((p) => p.status === "pending").reduce((a, b) => a + b.amountINR, 0) },
    { name: "Refund Req", amount: state.payments.filter((p) => p.status === "refund_requested").reduce((a, b) => a + b.amountINR, 0) },
  ];

  const financeCompare = [
    { name: "Reg Fees", revenue: registrationRevenue, expense: 0 },
    { name: "Sponsorship", revenue: sponsorshipReceived, expense: 0 },
    { name: "Other Income", revenue: manualIncome, expense: 0 },
    { name: "Actual Spend", revenue: 0, expense: totalExpenses },
    { name: "Planned Spend", revenue: 0, expense: plannedBudget },
  ];

  const attendanceChart = [
    { name: "Checked In", value: offlineAttendance },
    { name: "Pending", value: Math.max(0, individualParticipants - offlineAttendance) },
  ];

  return {
    kpis: {
      totalRegistrations,
      totalTeams,
      individualParticipants,
      completedRegistrations,
      pendingApprovals,
      onlineSubmissions,
      evaluatedSubmissions,
      shortlistedTeams,
      confirmedFinalists,
      paidTeams,
      registrationRevenue,
      sponsorshipReceived,
      totalExpenses,
      remainingBudget,
      totalCashRevenue,
      plannedBudget,
      assignedJudges,
      assignedMentors,
      activeVolunteers,
      openTickets,
      offlineAttendance,
    },
    charts: {
      registrationTrends,
      collegeParticipation: Array.from(collegeMap.entries()).map(([name, count]) => ({ name: name.slice(0, 18), count })),
      stateParticipation: Array.from(stateMap.entries()).map(([name, count]) => ({ name, count })),
      missionPopularity: Array.from(missionMap.entries()).map(([name, count]) => ({ name, count })),
      domainDistribution: Array.from(domainMap.entries()).map(([name, value]) => ({ name: name.slice(0, 16), value })),
      submissionBreakdown,
      evaluationProgress,
      funnel,
      paymentSummary,
      financeCompare,
      attendanceChart,
    },
  };
}
