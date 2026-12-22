"use client";

import { Download, Printer, Shield } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { generateQrDataUrl } from "@/lib/admin-utils";
import { triggerBlobDownload } from "@/lib/participant-utils";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import { IsoQrCode } from "@/components/shared/iso-qr-code";
import {
  CmdCard,
  DemoNoticeBanner,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Button } from "@/components/ui/button";

export default function ParticipantIdCardPage() {
  const { profile, team, finale } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const qrSeed = `DEMO-PASS|${profile.participantId}|${team?.id ?? "SOLO"}`;
  const roleLabel = team ? (team.isLeader ? "Team Leader" : "Team Member") : "Participant";

  const downloadPng = async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 760;
    canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background & subtle gradient
    ctx.fillStyle = "#050610";
    ctx.fillRect(0, 0, 760, 1080);

    const grad = ctx.createLinearGradient(0, 0, 760, 1080);
    grad.addColorStop(0, "#10152B");
    grad.addColorStop(1, "#080A20");
    ctx.fillStyle = grad;
    ctx.fillRect(28, 28, 704, 1024);

    ctx.strokeStyle = "#00D4FF";
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, 704, 1024);

    // Header
    ctx.fillStyle = "#FFC96C";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("E-CELL DYPTC PRESENTS", 64, 92);
    ctx.fillStyle = "#F4F4F5";
    ctx.font = "bold 40px sans-serif";
    ctx.fillText("HACK WITH DYPTC 2027", 64, 146);
    ctx.fillStyle = "#00D4FF";
    ctx.font = "bold 18px monospace";
    ctx.fillText("DEMO DIGITAL ENTRY PASS — NOT OFFICIAL", 64, 184);

    // Divider
    ctx.strokeStyle = "rgba(0,212,255,0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(64, 214);
    ctx.lineTo(696, 214);
    ctx.stroke();

    // Details
    ctx.fillStyle = "#F4F4F5";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText(profile.fullName || "Demo Participant", 64, 290);
    ctx.fillStyle = "#00D4FF";
    ctx.font = "bold 22px monospace";
    ctx.fillText(roleLabel.toUpperCase(), 64, 330);

    const rows = [
      ["PARTICIPANT ID", profile.participantId],
      ["TEAM", team ? `${team.name} (${team.id})` : "Unassigned"],
      ["COLLEGE", profile.college || "TBA"],
      ["CHECK-IN STATUS", finale.checkedIn ? "Checked In (Demo)" : "Not Checked In"],
      ["GRAND FINALE", `${EVENT_CONFIG.grandFinaleDateLabel} · ${EVENT_CONFIG.durationHours}h`],
    ];
    let y = 400;
    for (const [k, v] of rows) {
      ctx.fillStyle = "#A5AECB";
      ctx.font = "14px monospace";
      ctx.fillText(k, 64, y);
      ctx.fillStyle = "#F4F4F5";
      ctx.font = "bold 21px sans-serif";
      ctx.fillText(v.slice(0, 46), 64, y + 30);
      y += 74;
    }

    // Standards-compliant ISO/IEC 18004 QR Code
    const qrDataUrl = await generateQrDataUrl(qrSeed, 240);
    const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = qrDataUrl;
    });
    const qrSize = 232;
    const qx = 264;
    const qy = 772;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(qx - 14, qy - 14, qrSize + 28, qrSize + 28);
    ctx.drawImage(qrImg, qx, qy, qrSize, qrSize);

    // Watermark
    ctx.save();
    ctx.translate(380, 560);
    ctx.rotate(-0.35);
    ctx.fillStyle = "rgba(185,28,28,0.18)";
    ctx.font = "bold 84px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("DEMO PASS", 0, 0);
    ctx.restore();

    canvas.toBlob((blob) => {
      if (blob) {
        triggerBlobDownload(blob, `${profile.participantId}-DEMO-Pass.png`);
        showToast({ title: "Demo pass downloaded as PNG" });
      }
    }, "image/png");
  };

  return (
    <ParticipantShell
      pageTitle="Digital ID Card"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Digital ID Card" },
      ]}
    >
      <PageIntro
        eyebrow="Campus Entry Preview"
        title="Digital Participant Pass"
        description="Mobile-friendly entry pass with deterministic demo QR matrix. Live QR scanning activates once backend issuance is enabled."
        actions={
          <div className="flex flex-wrap gap-2 print:hidden">
            <Button type="button" onClick={downloadPng} className="bg-[#2563EB] hover:bg-[#1D4ED8]">
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PNG
            </Button>
            <Button type="button" variant="outline" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print Pass
            </Button>
          </div>
        }
      />

      <DemoNoticeBanner compact message="Watermarked DEMO pass with non-authoritative demo QR identifier." />

      <div className="mx-auto max-w-md">
        <CmdCard accent="cyan" className="relative overflow-hidden bg-gradient-to-b from-[#10152B] via-[#0B1026] to-[#080A20] p-6">
          {/* Diagonal DEMO Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span className="-rotate-25 font-display text-5xl font-black tracking-[0.2em] text-[#B91C1C]/18 uppercase select-none">
              DEMO PASS
            </span>
          </div>

          <div className="relative z-10 space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FFC96C]/45 bg-[#FFC96C]/12 text-[#FFC96C]">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold tracking-wider text-[#F4F4F5] uppercase">
                    Hack With DYPTC 2027
                  </p>
                  <p className="font-mono text-[9px] text-[#00D4FF] uppercase">
                    Avengers Edition · {EVENT_CONFIG.grandFinaleDateLabel}
                  </p>
                </div>
              </div>
              <StagePill status={finale.checkedIn ? "Checked In" : "Demo"} />
            </div>

            <div className="flex items-center gap-4">
              {profile.avatarDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.avatarDataUrl}
                  alt={profile.fullName}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover ring-2 ring-[#00D4FF]/40"
                />
              ) : (
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#00D4FF] font-display text-2xl font-bold text-[#050610]">
                  {(profile.fullName || "DP").slice(0, 2).toUpperCase()}
                </span>
              )}
              <div className="min-w-0">
                <h3 className="truncate font-heading text-lg font-bold text-[#F4F4F5]">
                  {profile.fullName}
                </h3>
                <p className="font-mono text-xs text-[#00D4FF]">{roleLabel}</p>
                <p className="truncate text-xs text-[#A5AECB]">{profile.college || "College TBA"}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#050610]/70 p-3.5 font-mono text-[11px]">
              <div>
                <p className="text-[9px] text-[#A5AECB] uppercase">Participant ID</p>
                <p className="mt-0.5 text-[#FFC96C]">{profile.participantId}</p>
              </div>
              <div>
                <p className="text-[9px] text-[#A5AECB] uppercase">Team ID</p>
                <p className="mt-0.5 text-[#F4F4F5]">{team?.id ?? "UNASSIGNED"}</p>
              </div>
              <div className="col-span-2">
                <p className="text-[9px] text-[#A5AECB] uppercase">Team Name</p>
                <p className="mt-0.5 truncate text-[#F4F4F5]">{team?.name ?? "No team joined"}</p>
              </div>
            </div>

            {/* Standards-compliant ISO/IEC 18004 QR Code (decodable offline) */}
            <div className="flex flex-col items-center gap-2 rounded-xl border border-[#00D4FF]/25 bg-white p-4">
              <IsoQrCode value={qrSeed} size={176} />
              <p className="font-mono text-[10px] font-semibold tracking-wider text-[#050610]">
                {qrSeed}
              </p>
            </div>
          </div>
        </CmdCard>
      </div>
    </ParticipantShell>
  );
}
