"use client";

import { useRef, useState } from "react";
import { Download, LogOut, QrCode, Upload, UserCheck } from "lucide-react";
import { decodeQrFromImageFile, exportRowsToCsv } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro, AdminKpi } from "@/components/admin/admin-primitives";
import { IsoQrCode } from "@/components/shared/iso-qr-code";
import { LiveQrCameraScanner } from "@/components/shared/live-qr-camera-scanner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminAttendancePage() {
  const { participants, checkInParticipant, checkOutParticipant } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [manualId, setManualId] = useState("");
  const [scanResult, setScanResult] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const checkedInCount = participants.filter((p) => p.checkedIn).length;

  const handleQrFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const decoded = await decodeQrFromImageFile(file);
      if (!decoded) {
        setScanResult("No valid ISO QR code detected in image.");
        showToast({ title: "QR decode failed", variant: "error" });
        return;
      }
      setScanResult(`Decoded: ${decoded}`);
      const res = checkInParticipant(decoded);
      showToast({ title: res.ok ? "Check-In Recorded" : "Notice", description: res.message, variant: res.ok ? "default" : "warning" });
    } catch {
      setScanResult("Could not read uploaded image.");
    }
  };

  const handleManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualId.trim()) return;
    const res = checkInParticipant(manualId);
    showToast({ title: res.ok ? "Check-In Recorded" : "Blocked", description: res.message, variant: res.ok ? "default" : "error" });
    setScanResult(res.message);
    if (res.ok) setManualId("");
  };

  return (
    <AdminShell pageTitle="Attendance & QR" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Attendance" }]}>
      <AdminIntro
        eyebrow="Entry Control"
        title="Attendance & ISO QR Scanner"
        description="Standards-compliant ISO/IEC 18004 demo QR decoding via jsQR. Prevents duplicate check-ins and syncs primary participant pass status."
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportRowsToCsv("HWD2027-DEMO-Attendance.csv", ["ID", "Name", "Team", "Checked In", "In Time", "Out Time"], participants.map((p) => [p.id, p.fullName, p.teamId ?? "Solo", p.checkedIn ? "Yes" : "No", p.checkedInAt ?? "", p.checkedOutAt ?? ""]))}
          >
            <Download className="h-3.5 w-3.5" />Export CSV
          </Button>
        }
      />
      <AdminBanner message="Demo QR tokens are NOT cryptographically signed entry passes." />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <AdminKpi label="Total Demo Roster" value={participants.length} accent="#CBD5E1" />
        <AdminKpi label="Checked In" value={checkedInCount} accent="#1D4ED8" />
        <AdminKpi label="Remaining" value={participants.length - checkedInCount} accent="#F97316" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <AdminCard accent="cyan" className="space-y-4 p-5 lg:col-span-5">
          <h3 className="flex items-center gap-2 mgmt-heading text-sm font-semibold text-[#0F172A]">
            <QrCode className="h-4 w-4 text-[#1D4ED8]" />
            Decode QR Image / Manual Check-In
          </h3>
          <LiveQrCameraScanner
            theme="light"
            onDecode={(decoded) => {
              setScanResult(`Live QR Decoded: ${decoded}`);
              const res = checkInParticipant(decoded);
              showToast({
                title: res.ok ? "Check-In Recorded" : "Notice",
                description: res.message,
                variant: res.ok ? "default" : "warning",
              });
            }}
          />

          <Button type="button" variant="outline" className="w-full" onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" />Upload QR Image to Scan (jsQR)
          </Button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { void handleQrFile(e.target.files?.[0]); e.target.value = ""; }} />

          <form onSubmit={handleManual} className="flex gap-2">
            <Input value={manualId} onChange={(e) => setManualId(e.target.value)} placeholder="DEMO-PART-2027-014" />
            <Button type="submit" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]">Check In</Button>
          </form>

          {scanResult ? (
            <div className="rounded border border-[#BFDBFE] bg-white p-3 font-mono text-[11px] text-[#1D4ED8]">
              {scanResult}
            </div>
          ) : null}

          <div className="flex items-center gap-3 border-t border-[#E2E8F0] pt-3">
            <IsoQrCode value="DEMO-PASS|DEMO-PART-2027-014|DEMO-TEAM-407" size={88} />
            <p className="text-[11px] text-[#64748B]">
              Sample scannable ISO QR for <strong className="text-[#0F172A]">DEMO-PART-2027-014</strong>. Right-click to save and test upload decoding above.
            </p>
          </div>
        </AdminCard>

        <AdminCard className="overflow-x-auto p-4 lg:col-span-7">
          <table className="w-full min-w-[540px] text-left text-xs">
            <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
              <tr><th className="py-2">ID</th><th className="py-2">Name</th><th className="py-2">Status</th><th className="py-2 text-right">Action</th></tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {participants.map((p) => (
                <tr key={p.id}>
                  <td className="py-2.5 font-mono text-[#C2410C]">{p.id}</td>
                  <td className="py-2.5">{p.fullName}</td>
                  <td className="py-2.5"><AdminBadge label={p.checkedOutAt ? "Checked Out" : p.checkedIn ? "Checked In" : "Pending"} /></td>
                  <td className="py-2.5 text-right">
                    {!p.checkedIn ? (
                      <Button size="sm" variant="outline" onClick={() => { const r = checkInParticipant(p.id); showToast({ title: r.message }); }}>
                        <UserCheck className="h-3.5 w-3.5" />In
                      </Button>
                    ) : !p.checkedOutAt ? (
                      <Button size="sm" variant="outline" onClick={() => { const r = checkOutParticipant(p.id); showToast({ title: r.message }); }}>
                        <LogOut className="h-3.5 w-3.5" />Out
                      </Button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </AdminCard>
      </div>
    </AdminShell>
  );
}
