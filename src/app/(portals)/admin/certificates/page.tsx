"use client";

import { useState } from "react";
import { Award, Ban, Download, FolderArchive, RefreshCw } from "lucide-react";
import { downloadCertificatesZip } from "@/lib/admin-utils";
import { buildDemoCertificatePdfBlob, triggerBlobDownload } from "@/lib/participant-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AdminCertificate, AdminCertificateCategory } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro, ConfirmReasonModal } from "@/components/admin/admin-primitives";
import { IsoQrCode } from "@/components/shared/iso-qr-code";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

const CATEGORIES: AdminCertificateCategory[] = [
  "Participation", "Finalist", "Winner", "Special award", "Volunteer", "Organizer", "Mentor", "Judge",
];

export default function AdminCertificatesPage() {
  const {
    certificates,
    participants,
    issueCertificate,
    bulkIssueParticipationCertificates,
    revokeCertificate,
    regenerateCertificate,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [recipientId, setRecipientId] = useState(participants[0]?.id ?? "");
  const [category, setCategory] = useState<AdminCertificateCategory>("Participation");
  const [revokeId, setRevokeId] = useState<string | null>(null);
  const [previewCert, setPreviewCert] = useState<AdminCertificate | null>(null);

  const downloadOne = (c: AdminCertificate) => {
    const blob = buildDemoCertificatePdfBlob(
      {
        id: c.id,
        certificateCode: c.code,
        type: c.category === "Winner" ? "Winner" : c.category === "Finalist" ? "Finalist" : c.category === "Special award" ? "Special Award" : "Participation",
        title: `${c.category} Certificate (Demo)`,
        unlocked: true,
        issuedAt: c.issuedAt,
        awardNote: `Demo ${c.category} Certificate`,
      },
      c.recipientName,
      c.teamName
    );
    triggerBlobDownload(blob, `${c.code}.pdf`);
  };

  return (
    <AdminShell pageTitle="Certificates" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Certificates" }]}>
      <AdminIntro
        eyebrow="Credential Desk"
        title="Certificate Management"
        description="Issue watermarked DEMO certificates across all 8 categories, download single PDFs, or bundle a real Bulk ZIP archive."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => { const n = bulkIssueParticipationCertificates(); showToast({ title: `Bulk issued ${n} demo certificates` }); }}>
              <Award className="h-3.5 w-3.5" />Bulk Issue Participation
            </Button>
            <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={async () => { const n = await downloadCertificatesZip(certificates); showToast({ title: `Downloaded ZIP (${n} PDFs)` }); }}>
              <FolderArchive className="h-3.5 w-3.5" />Bulk ZIP Download
            </Button>
          </div>
        }
      />
      <AdminBanner message="All PDFs carry DEMO ONLY watermarks. Issuing for DEMO-PART-2027-014 unlocks it inside Participant Dashboard." />

      <AdminCard className="flex flex-wrap items-center gap-2.5 p-4">
        <select value={recipientId} onChange={(e) => setRecipientId(e.target.value)} className="h-9 rounded border border-input bg-white px-2.5 text-xs text-[#0F172A]">
          {participants.map((p) => <option key={p.id} value={p.id}>{p.id} — {p.fullName}</option>)}
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value as AdminCertificateCategory)} className="h-9 rounded border border-input bg-white px-2.5 text-xs text-[#0F172A]">
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => {
          const p = participants.find((x) => x.id === recipientId);
          if (!p) return;
          issueCertificate({ recipientId: p.id, recipientName: p.fullName, teamName: p.teamId ?? "Participant", category });
          showToast({ title: `Issued ${category} certificate (Demo)` });
        }}>Issue Single Certificate</Button>
      </AdminCard>

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="py-2">Code</th><th className="py-2">Recipient</th><th className="py-2">Category</th><th className="py-2">Status</th><th className="py-2 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {certificates.map((c) => (
              <tr key={c.id}>
                <td className="py-3 font-mono text-[#C2410C]">{c.code}</td>
                <td className="py-3">{c.recipientName} <span className="text-[#64748B]">({c.teamName})</span></td>
                <td className="py-3">{c.category}</td>
                <td className="py-3"><AdminBadge label={c.revoked ? "Revoked" : c.issuedAt ? "Issued" : "Pending"} /></td>
                <td className="py-3 text-right">
                  <div className="inline-flex gap-1.5">
                    <Button size="sm" variant="outline" onClick={() => setPreviewCert(c)}>QR</Button>
                    {c.issuedAt && !c.revoked ? <Button size="sm" variant="outline" onClick={() => downloadOne(c)}><Download className="h-3.5 w-3.5" /></Button> : null}
                    {c.revoked ? (
                      <Button size="sm" variant="outline" onClick={() => regenerateCertificate(c.id)}><RefreshCw className="h-3.5 w-3.5" /></Button>
                    ) : (
                      <Button size="sm" variant="outline" className="text-[#DC2626]" onClick={() => setRevokeId(c.id)}><Ban className="h-3.5 w-3.5" /></Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <Modal open={Boolean(previewCert)} onOpenChange={(o) => !o && setPreviewCert(null)} title="Certificate Verification QR (Demo)" description={previewCert?.code ?? ""}>
        {previewCert ? (
          <div className="flex flex-col items-center gap-3 p-4">
            <IsoQrCode value={`DEMO-CERT|${previewCert.code}`} size={160} />
            <p className="font-mono text-xs text-[#C2410C]">{previewCert.code} — {previewCert.recipientName}</p>
          </div>
        ) : null}
      </Modal>

      <ConfirmReasonModal
        open={Boolean(revokeId)}
        onOpenChange={(o) => !o && setRevokeId(null)}
        title="Revoke Demo Certificate?"
        description="Marks the certificate revoked and records the reason."
        confirmLabel="Revoke"
        destructive
        onConfirm={(reason) => {
          if (revokeId) revokeCertificate(revokeId, reason);
          setRevokeId(null);
          showToast({ title: "Certificate revoked" });
        }}
      />
    </AdminShell>
  );
}
