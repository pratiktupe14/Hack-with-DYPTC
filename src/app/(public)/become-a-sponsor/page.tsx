"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Info, Users } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { SPONSOR_CATEGORIES } from "@/data/public-pages";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const sponsorSchema = z.object({
  companyName: z.string().trim().min(2, "Company name is required."),
  representativeName: z.string().trim().min(2, "Representative name is required."),
  designation: z.string().trim().min(2, "Designation is required."),
  officialEmail: z.string().trim().email("Enter a valid official email."),
  contactNumber: z.string().trim().regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid phone number."),
  website: z
    .string()
    .trim()
    .refine((v) => !v || /^https?:\/\//i.test(v), "Include http:// or https://"),
  category: z.string().trim().min(1, "Select a sponsorship category."),
  contribution: z.string().trim().min(2, "Describe proposed contribution."),
  message: z.string().trim().min(15, "Provide at least 15 characters."),
});

type SponsorFormValues = z.infer<typeof sponsorSchema>;

export default function BecomeASponsorPage() {
  const [validatedLocal, setValidatedLocal] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SponsorFormValues>({
    resolver: zodResolver(sponsorSchema),
    defaultValues: {
      companyName: "",
      representativeName: "",
      designation: "",
      officialEmail: "",
      contactNumber: "",
      website: "",
      category: "",
      contribution: "",
      message: "",
    },
  });

  const selectedCategory = useWatch({ control, name: "category" });

  const onSubmit = () => {
    setValidatedLocal(true);
  };

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Partner Initiative · Rescue / Pepper Potts Theme"
        title="Become a"
        accentWord="Sponsor"
        subtitle="Industry & Ecosystem Collaborations"
        description="Partner with E-Cell DYPTC to engage expected student AI builders across problem statements, technology tracks, mentorship, and brand presence."
        badgeText="Inquiry Form"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-10">
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Expected Online Teams", value: EVENT_CONFIG.expectedMetrics.onlineTeams },
            { label: "Expected Online Reach", value: EVENT_CONFIG.expectedMetrics.onlineParticipants },
            { label: "Expected Offline Finalists", value: EVENT_CONFIG.expectedMetrics.offlineParticipants },
          ].map((stat) => (
            <StaggerItem key={stat.label} variant="scale">
              <HolographicCard interactive className="h-full p-5 text-center border-blue-500/25">
                <Users className="mx-auto h-5 w-5 text-metallic-gold transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <p className="mt-2 font-display text-3xl font-bold text-metallic">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label} (Forecast)</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="fade-up" delay={0.06}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <HolographicCard className="space-y-3 border-blue-500/25 p-6">
              <Badge variant="gold">Collaboration Pathways</Badge>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {[
                  "Industry Problem Statement partnerships",
                  "Technology Track partnerships",
                  "Brand visibility across event touchpoints",
                  "Direct student developer engagement",
                  "Industry innovation & prototype discovery",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-border pt-3 text-xs text-muted-foreground">
                Sponsorship fee tiers and proposal PDFs are not yet published. Download links appear only once approved documents are available.
              </p>
            </HolographicCard>
          </div>

          <HolographicCard className="border-metallic-gold/30 p-6 lg:col-span-7">
            <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-blue-500/35 bg-blue-500/10 p-3 text-xs text-blue-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <span>
                Frontend validation preview only. Submitting this form validates locally and does <strong>not</strong> send emails or record real inquiries.
              </span>
            </div>

            {validatedLocal ? (
              <div className="space-y-4 py-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-metallic-gold" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-platinum-white">
                  Local Validation Complete
                </h2>
                <p className="mx-auto max-w-md text-sm text-muted-foreground">
                  No sponsorship inquiry has been transmitted because backend messaging is not connected yet.
                </p>
                <Button variant="outline" onClick={() => setValidatedLocal(false)}>
                  Edit Form Preview
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Company Name *" error={errors.companyName?.message}>
                    <Input {...register("companyName")} placeholder="Acme Labs" />
                  </Field>
                  <Field label="Representative Name *" error={errors.representativeName?.message}>
                    <Input {...register("representativeName")} placeholder="Full name" />
                  </Field>
                  <Field label="Designation *" error={errors.designation?.message}>
                    <Input {...register("designation")} placeholder="Developer Relations" />
                  </Field>
                  <Field label="Official Email *" error={errors.officialEmail?.message}>
                    <Input type="email" {...register("officialEmail")} placeholder="partner@company.com" />
                  </Field>
                  <Field label="Contact Number *" error={errors.contactNumber?.message}>
                    <Input type="tel" {...register("contactNumber")} placeholder="9876543210" />
                  </Field>
                  <Field label="Website (Optional)" error={errors.website?.message}>
                    <Input {...register("website")} placeholder="https://company.com" />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Interested Sponsorship Category *" error={errors.category?.message}>
                    <Select
                      value={selectedCategory}
                      onValueChange={(v) => setValue("category", v, { shouldValidate: true })}
                    >
                      <SelectTrigger aria-label="Interested sponsorship category">
                        <SelectValue placeholder="Choose category" />
                      </SelectTrigger>
                      <SelectContent>
                        {SPONSOR_CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Proposed Contribution *" error={errors.contribution?.message}>
                    <Input {...register("contribution")} placeholder="e.g. Track, Credits, Cash, Kit" />
                  </Field>
                </div>

                <Field label="Message *" error={errors.message?.message}>
                  <Textarea {...register("message")} placeholder="Share collaboration goals..." />
                </Field>

                <Button type="submit" variant="cinematic" className="w-full sm:w-auto">
                  Validate Inquiry Locally (Demo Only)
                </Button>
              </form>
            )}
          </HolographicCard>
        </div>
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-platinum-white/90">{label}</label>
      {children}
      {error ? <p role="alert" className="text-xs text-red-400">{error}</p> : null}
    </div>
  );
}
