"use client";

import { useMemo, useState } from "react";
import { Bookmark, CheckCircle2, Eye, Lock, Search, Sparkles } from "lucide-react";
import { DEMO_DASHBOARD_MISSIONS } from "@/data/participant-scenarios";
import { isDevPreviewEnabled } from "@/lib/dev-preview";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import type { DashboardMissionOption } from "@/types/participant";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  LockedModuleCard,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { Modal } from "@/components/ui/modal";

export default function ParticipantMissionsPage() {
  const showDevControls = isDevPreviewEnabled();
  const {
    team,
    selectedMissionId,
    bookmarkedMissionIds,
    missionsReleasedPreview,
    setMissionsReleasedPreview,
    toggleBookmarkMission,
    selectMission,
  } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [detailMission, setDetailMission] = useState<DashboardMissionOption | null>(null);
  const [confirmMission, setConfirmMission] = useState<DashboardMissionOption | null>(null);

  const domains = useMemo(
    () => ["All", ...new Set(DEMO_DASHBOARD_MISSIONS.map((m) => m.domain))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_DASHBOARD_MISSIONS.filter((m) => {
      if (domain !== "All" && m.domain !== domain) return false;
      if (difficulty !== "All" && m.difficulty !== difficulty) return false;
      if (q && !`${m.title} ${m.summary} ${m.domain} ${m.code}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, domain, difficulty]);

  return (
    <ParticipantShell
      pageTitle="Problem Statements"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Problem Statements" },
      ]}
    >
      <PageIntro
        eyebrow="Challenge Selection"
        title="Problem Statements"
        description="Bookmark challenges, inspect deliverables and criteria, and finalize selection (leader-only). Public /missions remains unchanged as Revealing Soon."
        actions={
          showDevControls ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setMissionsReleasedPreview(!missionsReleasedPreview)}
              className="border-[#FFC96C]/45 text-[#FFC96C]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {missionsReleasedPreview ? "Preview: Locked State" : "Preview: Released Demo"}
            </Button>
          ) : undefined
        }
      />

      <DemoNoticeBanner
        compact
        message="Synthetic demo briefs shown inside this dashboard only. Zero unpublished industry problem statements are exposed publicly."
      />

      {!missionsReleasedPreview ? (
        <LockedModuleCard
          title="Problem Statements Not Released Yet"
          description="Official problem statements are currently locked awaiting release by E-Cell DYPTC. Release date: TBA."
          ctaLabel="View Public Domains"
          ctaHref="/missions"
        />
      ) : (
        <div className="space-y-5">
          {/* Filters */}
          <CmdCard accent="neutral" className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A5AECB]" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search demo problem briefs..."
                className="pl-9"
              />
            </div>
            <div className="md:col-span-3">
              <select
                aria-label="Filter by domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="h-10 w-full rounded-md border border-input bg-[#080A20] px-3 text-sm text-[#F4F4F5]"
              >
                {domains.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                aria-label="Filter by difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="h-10 w-full rounded-md border border-input bg-[#080A20] px-3 text-sm text-[#F4F4F5]"
              >
                <option value="All">All Tiers</option>
                <option value="Core">Core</option>
                <option value="Advanced">Advanced</option>
                <option value="Frontier">Frontier</option>
              </select>
            </div>
          </CmdCard>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filtered.length === 0 ? (
              <CmdCard className="col-span-full p-8 text-center text-sm text-[#A5AECB]">
                No demo missions match your current filters.
              </CmdCard>
            ) : (
              filtered.map((mission) => {
                const isSelected = selectedMissionId === mission.id;
                const isSaved = bookmarkedMissionIds.includes(mission.id);
                return (
                  <CmdCard
                    key={mission.id}
                    accent={isSelected ? "gold" : "cyan"}
                    className="flex flex-col justify-between gap-4 p-5"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-[#00D4FF]">{mission.code} · {mission.difficulty}</span>
                        <div className="flex items-center gap-1.5">
                          <StagePill status="DEMO BRIEF" />
                          {isSelected ? <StagePill status="Selected" /> : null}
                        </div>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-wider text-[#FFC96C] uppercase">
                          {mission.domain}
                        </p>
                        <h3 className="mt-1 font-heading text-base font-semibold text-[#F4F4F5]">
                          {mission.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-[#A5AECB]">{mission.summary}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                      <Button type="button" variant="outline" size="sm" onClick={() => setDetailMission(mission)}>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Details
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => toggleBookmarkMission(mission.id)}
                        className={isSaved ? "border-[#FFC96C]/50 text-[#FFC96C]" : undefined}
                      >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        {isSaved ? "Bookmarked" : "Bookmark"}
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        disabled={!team?.isLeader || isSelected}
                        onClick={() => setConfirmMission(mission)}
                        className="ml-auto bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45"
                      >
                        {isSelected ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Selected
                          </>
                        ) : !team?.isLeader ? (
                          <>
                            <Lock className="h-3.5 w-3.5" />
                            Leader Only
                          </>
                        ) : (
                          "Select Mission"
                        )}
                      </Button>
                    </div>
                  </CmdCard>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Detail Modal */}
      <Modal
        open={Boolean(detailMission)}
        onOpenChange={(open) => !open && setDetailMission(null)}
        title={detailMission?.title ?? "Mission Details"}
        description={detailMission ? `${detailMission.code} · ${detailMission.domain} · Demo Brief Only` : ""}
      >
        {detailMission ? (
          <div className="space-y-4 text-xs text-[#D8DCE8]">
            <p className="leading-relaxed text-[#A5AECB]">{detailMission.summary}</p>
            <p>
              <strong className="text-[#FFC96C]">Industry Partner:</strong>{" "}
              {detailMission.industryPartner ?? "Pending confirmation (none fabricated)"}
            </p>
            <div>
              <p className="mb-1.5 font-mono text-[10px] tracking-wider text-[#00D4FF] uppercase">
                Expected Deliverables
              </p>
              <ul className="list-disc space-y-1 pl-4 text-[#A5AECB]">
                {detailMission.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-1.5 font-mono text-[10px] tracking-wider text-[#00D4FF] uppercase">
                Evaluation Criteria
              </p>
              <div className="flex flex-wrap gap-1.5">
                {detailMission.evaluationCriteria.map((c) => (
                  <span key={c} className="rounded border border-white/10 bg-[#080A20] px-2 py-0.5 font-mono text-[10px]">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmationDialog
        open={Boolean(confirmMission)}
        onOpenChange={(open) => !open && setConfirmMission(null)}
        title={`Confirm selection: ${confirmMission?.code ?? ""}?`}
        description="This updates your local demo team's selected mission statement."
        confirmLabel="Confirm Selection"
        onConfirm={() => {
          if (confirmMission) {
            const res = selectMission(confirmMission.id);
            showToast({
              title: res.ok ? "Mission Selected (Demo)" : "Action Blocked",
              description: res.message,
              variant: res.ok ? "default" : "error",
            });
          }
          setConfirmMission(null);
        }}
      />
    </ParticipantShell>
  );
}
