"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, Download, ExternalLink, Eye, Lock } from "lucide-react";
import type { DashboardCertificate } from "@/types/participant";
import { buildDemoCertificatePdfBlob, triggerBlobDownload } from "@/lib/participant-utils";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function ParticipantCertificatesPage() {
  const { certificates, profile, team } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);
  const [preview, setPreview] = useState<DashboardCertificate | null>(null);

  const downloadPdf = (cert: DashboardCertificate) => {
    const blob = buildDemoCertificatePdfBlob(
      cert,
      profile.fullName,
      team?.name ?? "Demo Team"
    );
    triggerBlobDownload(blob, `${cert.certificateCode}.pdf`);
    showToast({
      title: "DEMO Certificate PDF Downloaded",
      description: "Watermarked DEMO ONLY — not an officially issued certificate.",
    });
  };

  return (
    <ParticipantShell
      pageTitle="Certificates"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Certificates" },
      ]}
    >
      <PageIntro
        eyebrow="Verified Credentials Preview"
        title="Certificates"
        description="Participation, Finalist, Winner, and Special Award certificates stay locked until officially issued after the event."
      />

      <DemoNoticeBanner compact message="Unlocked preview certificates are watermarked DEMO ONLY. Zero real certificates have been issued." />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {certificates.map((cert) => (
          <CmdCard
            key={cert.id}
            accent={cert.unlocked ? "gold" : "neutral"}
            className="flex flex-col justify-between gap-4 p-6"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                    cert.unlocked
                      ? "border-[#FFC96C]/45 bg-[#FFC96C]/12 text-[#FFC96C]"
                      : "border-white/10 bg-[#080A20] text-[#64748B]"
                  }`}
                >
                  {cert.unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                </span>
                <StagePill status={cert.unlocked ? "Demo Unlocked" : "Locked"} />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-[#00D4FF] uppercase">
                  {cert.type}
                </p>
                <h3 className="mt-1 font-heading text-base font-semibold text-[#F4F4F5]">
                  {cert.title}
                </h3>
              </div>
              <p className="text-xs text-[#A5AECB]">{cert.awardNote}</p>
              <p className="font-mono text-[10px] text-[#D8DCE8]">
                ID: {cert.certificateCode} · Issued: {cert.issuedAt ?? "Pending"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!cert.unlocked}
                onClick={() => setPreview(cert)}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Preview
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={!cert.unlocked}
                onClick={() => downloadPdf(cert)}
                className="bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download PDF (Demo)
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={`/verify/${cert.certificateCode}`}>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Verify
                </Link>
              </Button>
            </div>
          </CmdCard>
        ))}
      </div>

      <Modal
        open={Boolean(preview)}
        onOpenChange={(open) => !open && setPreview(null)}
        title={preview?.title ?? "Certificate Preview"}
        description="Watermarked demonstration preview — not valid for verification."
      >
        {preview ? (
          <div className="relative overflow-hidden rounded-xl border border-[#FFC96C]/45 bg-[#050610] p-6 text-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center -rotate-18 font-display text-4xl font-black tracking-[0.2em] text-[#B91C1C]/20 uppercase"
            >
              DEMO ONLY
            </span>
            <div className="relative space-y-2">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#FFC96C] uppercase">
                Hack With DYPTC 2027 · Avengers Edition
              </p>
              <p className="text-xs text-[#A5AECB]">Demo certificate awarded to</p>
              <p className="font-display text-2xl font-bold text-[#F4F4F5]">{profile.fullName}</p>
              <p className="text-xs text-[#D8DCE8]">{team?.name ?? "Demo Team"} · {preview.awardNote}</p>
              <p className="pt-2 font-mono text-[10px] text-[#00D4FF]">{preview.certificateCode}</p>
            </div>
          </div>
        ) : null}
      </Modal>
    </ParticipantShell>
  );
}
