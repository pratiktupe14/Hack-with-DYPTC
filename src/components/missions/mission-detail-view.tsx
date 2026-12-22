"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Download, Lock } from "lucide-react";
import type { DetailedMissionItem } from "@/data/mock/missions-published";
import { useUIStore } from "@/stores/ui-store";
import { Container } from "@/components/shared/container";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { CinematicCharacterHero } from "@/components/public/cinematic-character-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IronManBackdrop } from "./iron-man-backdrop";

export function MissionUnavailableView({ domainName }: { domainName: string }) {
  return (
    <div className="bg-[#080810]">
      <CinematicCharacterHero
        character="iron-man"
        image="/assets/images/characters/iron-man.webp"
        imageAlt="Iron Man combination artwork featuring Mark VII repulsor and armored flight"
        imageWidth={1920}
        imageHeight={1080}
        eyebrow="Proposed Challenge Domain · Iron Man Theme"
        title={domainName}
        subtitle="Problem Statement Locked"
        description="Official briefs, requirements, datasets, and downloadable PDFs for this proposed domain will appear here once approved and released by E-Cell DYPTC."
        contentPosition="bottom-center"
        gradientDirection="bottom"
        imagePosition="50% 10%"
        mobilePosition="50% 8%"
        overlayOpacity={0.22}
        compact
        themeColors={{
          primary: "#38BDF8",
          secondary: "#FBBF24",
          accent: "#FBBF24",
          bg: "#080810",
          glow: "rgba(56, 189, 248, 0.36)",
        }}
        status={
          <Badge variant="gold" className="gap-1.5">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Proposed Domain · Locked
          </Badge>
        }
        buttons={
          <>
            <Button
              asChild
              className="border border-[#FBBF24]/55 bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white hover:brightness-110"
            >
              <Link href="/missions">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Problem Statements
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-[#38BDF8]/45 bg-[#080810]/70 hover:border-[#38BDF8]">
              <Link href="/">Back to Home</Link>
            </Button>
          </>
        }
      />
    </div>
  );
}

export function MissionDetailView({
  mission,
  backHref,
  isPreviewMode = false,
}: {
  mission: DetailedMissionItem;
  backHref: string;
  isPreviewMode?: boolean;
}) {
  const showToast = useUIStore((s) => s.showToast);
  const [selected, setSelected] = useState(false);

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32">
      <IronManBackdrop />
      <Container className="relative z-10 space-y-8">
        <Button asChild variant="ghost" size="sm">
          <Link href={backHref}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Missions
          </Link>
        </Button>

        <div className="flex flex-col gap-5 rounded-2xl border border-metallic-gold/30 bg-surface-1/85 p-6 backdrop-blur-md sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-metallic-gold">
                {mission.code}
              </span>
              <Badge variant="neutral">{mission.domain}</Badge>
              {isPreviewMode ? (
                <Badge variant="orange">Synthetic Demo Template</Badge>
              ) : null}
            </div>
            <h1 className="font-display text-2xl font-extrabold text-metallic sm:text-4xl">
              {mission.title}
            </h1>
            <p className="text-sm text-sky-300">{mission.industryPartner}</p>
            <div className="flex flex-wrap gap-1.5">
              {mission.techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border bg-surface-0 px-2.5 py-0.5 font-mono text-[10px] text-platinum-white/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            {mission.pdfUrl ? (
              <Button asChild variant="outline">
                <a href={mission.pdfUrl} download>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF
                </a>
              </Button>
            ) : null}
            <Button
              variant={selected ? "gold" : "cinematic"}
              onClick={() => {
                setSelected(true);
                showToast({
                  title: "Demo selection noted",
                  description: `${mission.code} selected locally only. Not an official application.`,
                });
              }}
            >
              {selected ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Selected (Demo Only)
                </>
              ) : (
                "Select Mission"
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <HolographicCard className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-platinum-white">Background</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{mission.background}</p>
              <h3 className="pt-2 font-heading text-base font-semibold text-platinum-white">Business Problem</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{mission.businessProblem}</p>
            </HolographicCard>

            <ListSection title="Objectives" items={mission.objectives} />
            <ListSection title="Functional Requirements" items={mission.functionalRequirements} />
            <ListSection title="Technical Requirements" items={mission.technicalRequirements} />
            <ListSection title="Constraints" items={mission.constraints} />

            <HolographicCard className="space-y-3">
              <h2 className="font-heading text-lg font-semibold text-platinum-white">
                Mission FAQs
              </h2>
              <Accordion type="single" collapsible>
                {mission.faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`m-faq-${idx}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </HolographicCard>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <ListSection title="Expected Deliverables" items={mission.expectedDeliverables} />

            <HolographicCard className="space-y-3">
              <h2 className="font-heading text-base font-semibold text-platinum-white">Datasets</h2>
              {mission.datasets.map((ds) => (
                <div key={ds.label} className="rounded-lg border border-border bg-surface-0/75 p-3 text-xs">
                  <p className="font-heading font-semibold text-platinum-white">{ds.label}</p>
                  <p className="mt-1 text-muted-foreground">{ds.note}</p>
                </div>
              ))}
            </HolographicCard>

            <HolographicCard className="space-y-3">
              <h2 className="font-heading text-base font-semibold text-platinum-white">Evaluation Criteria</h2>
              {mission.evaluationCriteria.map((c) => (
                <div key={c.criterion} className="flex items-center justify-between gap-2 border-b border-border/60 pb-2 text-xs last:border-0 last:pb-0">
                  <span className="text-platinum-white/90">{c.criterion}</span>
                  <span className="font-mono text-[10px] text-muted-foreground">{c.weightLabel}</span>
                </div>
              ))}
            </HolographicCard>

            <HolographicCard className="space-y-3">
              <h2 className="font-heading text-base font-semibold text-platinum-white">Resources</h2>
              {mission.resources.map((res) => (
                <div key={res.label} className="text-xs">
                  <p className="font-heading font-semibold text-platinum-white">{res.label}</p>
                  <p className="text-muted-foreground">{res.note}</p>
                </div>
              ))}
            </HolographicCard>
          </aside>
        </div>
      </Container>
    </section>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <HolographicCard className="space-y-3">
      <h2 className="font-heading text-base font-semibold text-platinum-white">{title}</h2>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </HolographicCard>
  );
}
