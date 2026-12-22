"use client";

import { useState } from "react";
import { ExternalLink, Lock, Plus, Trash2 } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { SponsorBenefitRecord, SponsorCategory, SponsorPipelineStage } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro, AdminKpi } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

const STAGES: SponsorPipelineStage[] = ["Lead", "Contacted", "Interested", "Proposal Sent", "Negotiation", "Confirmed", "Payment Pending", "Received", "Rejected"];
const CATEGORIES: SponsorCategory[] = ["In-kind Sponsor", "Title Sponsor", "Powered By Partner", "Platinum Sponsor", "Gold Sponsor", "Silver Sponsor", "Industry Problem Statement Partner", "Technology Partner", "Education Partner", "Food and Beverage Partner", "Transportation Partner", "Community Partner", "Custom Partnership"];
const BENEFIT_TYPES: SponsorBenefitRecord["benefitType"][] = [
  "Cash sponsorship",
  "In-kind sponsorship",
  "Technology partnership",
  "Software licenses",
  "API credits",
  "Workshop",
  "Industry problem statement",
];

export default function AdminSponsorsPage() {
  const {
    sponsors,
    sponsorBenefits,
    teams,
    upsertSponsor,
    deleteSponsor,
    upsertSponsorBenefit,
    deleteSponsorBenefit,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const eligibleParticipantsCount = new Set(
    teams
      .filter((t) => t.shortlistStatus === "Shortlisted")
      .flatMap((t) => t.memberIds)
  ).size;
  const n8nBenefit = sponsorBenefits.find(
    (b) => b.id === "BEN-N8N-2027" || b.partnerName.toLowerCase() === "n8n"
  );

  const [open, setOpen] = useState(false);
  const [company, setCompany] = useState("");
  const [category, setCategory] = useState<SponsorCategory>("Gold Sponsor");
  const [proposed, setProposed] = useState(50000);

  const [benOpen, setBenOpen] = useState(false);
  const [benForm, setBenForm] = useState<Omit<SponsorBenefitRecord, "id">>({
    partnerName: sponsors[0]?.companyName ?? "",
    benefitType: "API credits",
    benefitDescription: "",
    quantity: "TBA",
    eligibility: "Shortlisted Finalists",
    activationPeriod: "TBA",
    distributionStatus: "Proposed",
    publicVisible: false,
    internalRedemptionInfo: "INTERNAL ONLY — TBA",
  });

  const confirmedCount = sponsors.filter((s) => s.stage === "Confirmed" || s.stage === "Received").length;
  const prospectiveCount = sponsors.length - confirmedCount;

  return (
    <AdminShell pageTitle="Sponsors CRM" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Sponsors" }]}>
      <AdminIntro
        eyebrow="Partnership Pipeline"
        title="Sponsor CRM &amp; Benefit Records"
        description="Keep confirmed and prospective partners strictly separated. Software licenses, API credits, and in-kind perks are tracked as non-cash benefits and NEVER counted as received cash."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setBenOpen(true)}
              className="border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
            >
              <Plus className="h-3.5 w-3.5" />Add Benefit
            </Button>
            <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" />Add Prospect</Button>
          </div>
        }
      />
      <AdminBanner message="Private redemption links stay strictly internal inside Admin CRM and never render on public /sponsors." />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <AdminKpi label="Pipeline Proposed" value={formatINR(sponsors.reduce((s, x) => s + x.proposedAmountINR, 0))} accent="#F97316" />
        <AdminKpi label="Confirmed Commitments" value={formatINR(sponsors.reduce((s, x) => s + x.confirmedAmountINR, 0))} />
        <AdminKpi label="Cash Received" value={formatINR(sponsors.reduce((s, x) => s + x.receivedAmountINR, 0))} accent="#1D4ED8" />
        <AdminKpi label="Confirmed / Prospective" value={`${confirmedCount} / ${prospectiveCount}`} hint={`${sponsorBenefits.length} non-cash benefit(s)`} />
      </div>

      {/* Confirmed In-Kind License Tracking (Strictly separate from cash metrics) */}
      {n8nBenefit ? (
        <AdminCard className="space-y-4 border-[#F97316]/35 bg-[#FFF7ED]/40 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C2410C]">
                Confirmed In-Kind Sponsorship · Non-Cash (₹0 Cash Contribution)
              </p>
              <h3 className="mgmt-heading mt-0.5 text-base">
                n8n Cloud Pro Subscription — License Tracker
              </h3>
              <p className="text-xs text-[#475569]">
                {n8nBenefit.durationLabel ?? "One month from activation"} · Eligibility: {n8nBenefit.eligibility}
              </p>
            </div>
            <a
              href="https://n8n.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F97316]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFF7ED]"
            >
              n8n.io
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            <AdminKpi label="Total Licenses" value={String(n8nBenefit.totalLicenses ?? 500)} accent="#F97316" />
            <AdminKpi label="Eligible Participants" value={String(eligibleParticipantsCount)} hint="From shortlisted teams" accent="#1D4ED8" />
            <AdminKpi label="Distributed Licenses" value={n8nBenefit.distributedCount ?? "Pending"} hint="Not fabricated" />
            <AdminKpi label="Pending Distribution" value={n8nBenefit.distributedCount != null ? String((n8nBenefit.totalLicenses ?? 500) - n8nBenefit.distributedCount) : "Pending"} hint="Awaiting backend release" />
            <AdminKpi label="Redeemed Licenses" value={n8nBenefit.redeemedCount ?? "Pending"} hint="Not fabricated" />
          </div>
        </AdminCard>
      ) : null}

      <AdminCard className="overflow-x-auto p-5">
        <h3 className="mgmt-heading mb-3 text-sm">Partnership Pipeline</h3>
        <table className="w-full min-w-[780px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="px-2 py-2">Company (Demo)</th><th className="px-2 py-2">Category</th><th className="px-2 py-2">Stage</th><th className="px-2 py-2">Proposed</th><th className="px-2 py-2">Received</th><th className="px-2 py-2">In-Kind</th><th className="px-2 py-2 text-right">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {sponsors.map((sp) => (
              <tr key={sp.id}>
                <td className="px-2 py-3 font-medium text-[#0F172A]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span>{sp.companyName}</span>
                    {sp.isDemoProspect === false ? (
                      <a
                        href={sp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-[#FFF7ED] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#C2410C]"
                      >
                        Verified <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    ) : null}
                  </div>
                </td>
                <td className="px-2 py-3 text-[#475569]">{sp.category}</td>
                <td className="px-2 py-3">
                  <select
                    aria-label={`Stage for ${sp.companyName}`}
                    value={sp.stage}
                    onChange={(e) => upsertSponsor({ ...sp, stage: e.target.value as SponsorPipelineStage })}
                    className="h-8 rounded border border-[#E2E8F0] bg-white px-2 font-mono text-[10px] text-[#0F172A]"
                  >
                    {STAGES.map((st) => <option key={st} value={st}>{st}</option>)}
                  </select>
                </td>
                <td className="px-2 py-3 font-mono text-[#C2410C]">{formatINR(sp.proposedAmountINR)}</td>
                <td className="px-2 py-3 font-mono text-[#1D4ED8]">{formatINR(sp.receivedAmountINR)}</td>
                <td className="px-2 py-3 text-[#64748B]">{sp.inKindBenefit}</td>
                <td className="px-2 py-3 text-right">
                  <div className="inline-flex gap-1.5">
                    <AdminBadge
                      label={
                        sp.category === "In-kind Sponsor" && sp.stage === "Confirmed"
                          ? "Confirmed (In-Kind)"
                          : sp.stage === "Confirmed" || sp.stage === "Received"
                            ? "Confirmed"
                            : "Prospect"
                      }
                    />
                    <Button size="sm" variant="outline" onClick={() => deleteSponsor(sp.id)}><Trash2 className="h-3.5 w-3.5 text-[#DC2626]" /></Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      {/* Sponsorship Benefit Records (non-cash, private redemption) */}
      <AdminCard className="overflow-x-auto p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="mgmt-heading text-sm">Sponsorship Benefit Records (Non-Cash &amp; Internal Redemption)</h3>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#C2410C]">
            <Lock className="h-3 w-3" /> Redemption links stay private
          </span>
        </div>
        <table className="w-full min-w-[820px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[10px] text-[#64748B] uppercase">
            <tr>
              <th className="px-2 py-2">Partner</th>
              <th className="px-2 py-2">Benefit &amp; Qty</th>
              <th className="px-2 py-2">Eligibility / Window</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Public</th>
              <th className="px-2 py-2">Internal Redemption</th>
              <th className="px-2 py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {sponsorBenefits.map((b) => (
              <tr key={b.id}>
                <td className="px-2 py-3">
                  <p className="font-semibold text-[#0F172A]">{b.partnerName}</p>
                  <p className="font-mono text-[10px] text-[#1D4ED8]">{b.benefitType}</p>
                </td>
                <td className="px-2 py-3">
                  <p className="text-[#0F172A]">{b.benefitDescription}</p>
                  <p className="text-[10px] text-[#64748B]">Qty: {b.quantity}</p>
                </td>
                <td className="px-2 py-3 text-[11px] text-[#475569]">
                  {b.eligibility}<br />{b.activationPeriod}
                </td>
                <td className="px-2 py-3"><AdminBadge label={b.distributionStatus} /></td>
                <td className="px-2 py-3">
                  <button
                    type="button"
                    onClick={() => upsertSponsorBenefit({ ...b, publicVisible: !b.publicVisible })}
                    className="cursor-pointer rounded border border-[#E2E8F0] px-2 py-1 text-[10px] font-semibold text-[#1D4ED8]"
                  >
                    {b.publicVisible ? "Approved" : "Hidden"}
                  </button>
                </td>
                <td className="px-2 py-3 font-mono text-[10px] text-[#C2410C]">{b.internalRedemptionInfo}</td>
                <td className="px-2 py-3 text-right">
                  <Button size="sm" variant="outline" onClick={() => deleteSponsorBenefit(b.id)}>
                    <Trash2 className="h-3.5 w-3.5 text-[#DC2626]" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <Modal open={open} onOpenChange={setOpen} title="Add Prospective Sponsor (Demo)">
        <div className="space-y-3">
          <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Prospective company name *" />
          <select value={category} onChange={(e) => setCategory(e.target.value as SponsorCategory)} className="h-9 w-full rounded border border-input bg-white px-2 text-xs text-[#0F172A]">
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <Input type="number" value={proposed} onChange={(e) => setProposed(Number(e.target.value))} placeholder="Proposed INR" />
          <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" disabled={!company.trim()} onClick={() => {
            if (sponsors.some((x) => x.companyName.trim().toLowerCase() === company.trim().toLowerCase())) {
              showToast({ title: `${company.trim()} already exists in Sponsor CRM`, variant: "warning" });
              return;
            }
            upsertSponsor({ id: `DEMO-SPN-${Date.now().toString().slice(-3)}`, companyName: company.trim(), contactPerson: "Rep TBA", email: "contact@example.invalid", phone: "0000000000", category, stage: "Lead", proposedAmountINR: proposed, confirmedAmountINR: 0, receivedAmountINR: 0, inKindBenefit: "None", deliverables: "TBA", website: "https://example.invalid", followUpDate: "TBA", notes: "Demo prospect only", isDemoProspect: true });
            setOpen(false); setCompany("");
            showToast({ title: "Prospect added to CRM" });
          }}>Save Prospect</Button>
        </div>
      </Modal>

      <Modal open={benOpen} onOpenChange={setBenOpen} title="Add Sponsorship Benefit Record">
        <div className="space-y-3">
          <Input value={benForm.partnerName} onChange={(e) => setBenForm({ ...benForm, partnerName: e.target.value })} placeholder="Partner name *" />
          <select value={benForm.benefitType} onChange={(e) => setBenForm({ ...benForm, benefitType: e.target.value as SponsorBenefitRecord["benefitType"] })} className="h-9 w-full rounded border border-input bg-white px-2 text-xs text-[#0F172A]">
            {BENEFIT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <Input value={benForm.benefitDescription} onChange={(e) => setBenForm({ ...benForm, benefitDescription: e.target.value })} placeholder="Benefit description *" />
          <div className="grid grid-cols-2 gap-2">
            <Input value={benForm.quantity} onChange={(e) => setBenForm({ ...benForm, quantity: e.target.value })} placeholder="Quantity" />
            <Input value={benForm.eligibility} onChange={(e) => setBenForm({ ...benForm, eligibility: e.target.value })} placeholder="Eligibility" />
          </div>
          <Input value={benForm.activationPeriod} onChange={(e) => setBenForm({ ...benForm, activationPeriod: e.target.value })} placeholder="Activation period" />
          <Input value={benForm.internalRedemptionInfo} onChange={(e) => setBenForm({ ...benForm, internalRedemptionInfo: e.target.value })} placeholder="Internal redemption notes (private)" />
          <Button
            className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]"
            disabled={!benForm.partnerName.trim() || !benForm.benefitDescription.trim()}
            onClick={() => {
              upsertSponsorBenefit({ ...benForm, id: `BEN-${Date.now().toString().slice(-4)}` });
              setBenOpen(false);
              setBenForm((p) => ({ ...p, benefitDescription: "" }));
              showToast({ title: "Non-cash benefit record saved" });
            }}
          >
            Save Benefit Record
          </Button>
        </div>
      </Modal>
    </AdminShell>
  );
}
