"use client";

import { HOME_FAQS } from "@/data/home";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  return (
    <CinematicSection id="faq" backdrop="cosmic" className="border-b border-border">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Mission Briefing FAQ"
          description="Answers sourced strictly from approved Hack With DYPTC 2027 event configuration."
          align="center"
        />

        <ScrollReveal variant="blur-sharp" delay={0.08}>
          <div className="mt-10 rounded-2xl border border-border bg-surface-1/80 px-5 py-2 backdrop-blur-md sm:px-7">
            <Accordion type="single" collapsible defaultValue={HOME_FAQS[0].id}>
              <StaggerContainer stagger={0.05}>
                {HOME_FAQS.map((item) => (
                  <StaggerItem key={item.id} variant="fade-up">
                    <AccordionItem value={item.id}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </Accordion>
          </div>
        </ScrollReveal>
      </div>
    </CinematicSection>
  );
}
