"use client";

import { useState } from "react";
import { Download, QrCode, Upload } from "lucide-react";
import { decodeQrFromImageFile, exportRowsToCsv } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import { LiveQrCameraScanner } from "@/components/shared/live-qr-camera-scanner";
import {
  ManagementCard,
  ManagementMetricCard,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerAttendancePage() {
  const { participants, checkInParticipant, checkOutParticipant } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [manualId, setManualId] = useState("");
  const [scanResult, setScanResult] = useState<string | null>(null);

  const checkedInCount = participants.filter((p) => p.checkedIn).length;

  const handleManualCheckIn = () => {
    const res = checkInParticipant(manualId);
    setScanResult(res.message);
    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
    if (res.ok) setManualId("");
  };

  const handleQrUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const decoded = await decodeQrFromImageFile(file);
      if (!decoded) {
        setScanResult("No QR code detected inside uploaded image.");
        return;
      }
      const res = checkInParticipant(decoded);
      setScanResult(`QR Decoded (${decoded}) → ${res.message}`);
      showToast({ title: res.message, variant: res.ok ? "default" : "error" });
    } catch {
      setScanResult("Unable to decode image file.");
    }
  };

  return (
    <OrganizerShell
      pageTitle="Attendance & QR"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Attendance & QR" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Check-In &amp; Scanner
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">QR Attendance Operations</h2>
        </div>
        <button
          type="button"
          onClick={() =>
            exportRowsToCsv(
              "HWD2027-DEMO-Attendance.csv",
              ["ID", "Name", "College", "Checked In", "In Time", "Out Time"],
              participants.map((p) => [p.id, p.fullName, p.college, p.checkedIn, p.checkedInAt ?? "", p.checkedOutAt ?? ""])
            )
          }
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#1D4ED8]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
        >
          <Download className="h-3.5 w-3.5" />
          Export Attendance CSV
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ManagementMetricCard label="Total Roster" value={participants.length} tone="blue" />
        <ManagementMetricCard label="Checked In" value={checkedInCount} tone="green" />
        <ManagementMetricCard label="Pending Arrival" value={participants.length - checkedInCount} tone="orange" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ManagementCard className="space-y-4 p-5">
          <h3 className="mgmt-heading flex items-center gap-2 text-sm">
            <QrCode className="h-4 w-4 text-[#1D4ED8]" />
            QR Image Upload (jsQR Decoder) &amp; Manual Entry
          </h3>
          <div className="flex flex-wrap gap-2">
            <input
              value={manualId}
              onChange={(e) => setManualId(e.target.value)}
              placeholder="Enter DEMO-PART-2027-014 or QR string"
              className="h-10 flex-1 rounded-[10px] border border-[#CBD5E1] px-3 font-mono text-xs"
            />
            <button
              type="button"
              onClick={handleManualCheckIn}
              className="cursor-pointer rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
            >
              Verify Check-In
            </button>
          </div>
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#1D4ED8]/40 bg-[#EFF6FF] p-4 text-xs font-semibold text-[#1D4ED8]">
            <Upload className="h-4 w-4" />
            Upload Digital Pass QR Image (.png / .jpg)
            <input type="file" accept="image/*" onChange={handleQrUpload} className="sr-only" />
          </label>
          {scanResult ? (
            <ManagementNotification tone="info" title="Scanner Result" message={scanResult} />
          ) : null}
        </ManagementCard>

        <LiveQrCameraScanner
          theme="light"
          onDecode={(decoded) => {
            const res = checkInParticipant(decoded);
            setScanResult(`Live QR Decoded (${decoded}) → ${res.message}`);
            showToast({ title: res.message, variant: res.ok ? "default" : "error" });
          }}
        />
      </div>

      <ManagementCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10px] font-semibold text-[#475569] uppercase">
            <tr>
              <th className="px-3 py-2.5">Participant ID</th>
              <th className="px-3 py-2.5">Name</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5">Check-In</th>
              <th className="px-3 py-2.5">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {participants.map((p) => (
              <tr key={p.id} className="hover:bg-[#F8FAFC]">
                <td className="px-3 py-3 font-mono font-semibold text-[#1D4ED8]">{p.id}</td>
                <td className="px-3 py-3 font-medium text-[#0F172A]">{p.fullName}</td>
                <td className="px-3 py-3"><ManagementStatusBadge label={p.checkedIn ? "Checked In" : "Pending"} /></td>
                <td className="px-3 py-3 font-mono text-[11px] text-[#64748B]">{p.checkedInAt ?? "—"}</td>
                <td className="px-3 py-3">
                  {p.checkedIn ? (
                    <button
                      type="button"
                      onClick={() => showToast({ title: checkOutParticipant(p.id).message })}
                      className="cursor-pointer rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-semibold text-[#475569]"
                    >
                      Check Out
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => showToast({ title: checkInParticipant(p.id).message })}
                      className="cursor-pointer rounded-lg bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-semibold text-white"
                    >
                      Check In
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ManagementCard>
    </OrganizerShell>
  );
}
