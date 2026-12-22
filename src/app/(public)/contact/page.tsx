"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Headphones, Info, MapPin } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required."),
  email: z.string().trim().email("Enter a valid email address."),
  topic: z.string().trim().min(2, "Enter a subject or inquiry topic."),
  message: z.string().trim().min(15, "Message must be at least 15 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [validatedLocal, setValidatedLocal] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", topic: "", message: "" },
  });

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Comms Channel · Black Widow Theme"
        title="Contact &"
        accentWord="Help Desk"
        subtitle="Support & Inquiries"
        description="Official E-Cell DYPTC contact channels, venue information, and local inquiry validation. Zero fabricated phone numbers or email addresses are displayed."
        badgeText="Contacts TBA"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ScrollReveal variant="slide-left" className="space-y-4 lg:col-span-5">
            <HolographicCard interactive className="space-y-3 border-red-500/25 p-6">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-red-400" aria-hidden="true" />
                <h2 className="font-heading text-base font-semibold text-platinum-white">
                  Institution &amp; Venue
                </h2>
              </div>
              <p className="text-sm text-platinum-white/90">{EVENT_CONFIG.organizer}</p>
              <p className="text-sm text-muted-foreground">{EVENT_CONFIG.contact.campusAddress}</p>
            </HolographicCard>

            <HolographicCard className="space-y-2 border-slate-400/25 p-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2 text-platinum-white">
                <Headphones className="h-5 w-5 text-metallic-gold" aria-hidden="true" />
                <h2 className="font-heading text-base font-semibold">Official Contacts</h2>
              </div>
              <p>{EVENT_CONFIG.contact.emailLabel}</p>
              <p>{EVENT_CONFIG.contact.phoneLabel}</p>
              <p className="pt-1 text-xs">
                Participant support, help desk hours, and sponsorship desk contacts will be published once approved.
              </p>
            </HolographicCard>
          </ScrollReveal>

          <ScrollReveal variant="slide-right" delay={0.08} className="lg:col-span-7">
          <HolographicCard className="border-red-500/25 p-6">
            <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
              <span>
                Frontend demo validation only. Submitting this form does not deliver emails or store messages.
              </span>
            </div>

            {validatedLocal ? (
              <div className="space-y-3 py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-metallic-gold" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-platinum-white">
                  Local Validation Complete
                </h2>
                <p className="text-sm text-muted-foreground">
                  Message was not sent — backend email delivery is not enabled in this frontend stage.
                </p>
                <Button variant="outline" onClick={() => setValidatedLocal(false)}>
                  Back to Form
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(() => setValidatedLocal(true))} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="c-name" className="text-xs font-medium">Name *</label>
                    <Input id="c-name" {...register("name")} placeholder="Your name" />
                    {errors.name ? <p role="alert" className="text-xs text-red-400">{errors.name.message}</p> : null}
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="c-email" className="text-xs font-medium">Email *</label>
                    <Input id="c-email" type="email" {...register("email")} placeholder="you@example.edu" />
                    {errors.email ? <p role="alert" className="text-xs text-red-400">{errors.email.message}</p> : null}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="c-topic" className="text-xs font-medium">Subject *</label>
                  <Input id="c-topic" {...register("topic")} placeholder="Participant support / Sponsorship inquiry" />
                  {errors.topic ? <p role="alert" className="text-xs text-red-400">{errors.topic.message}</p> : null}
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="c-msg" className="text-xs font-medium">Message *</label>
                  <Textarea id="c-msg" {...register("message")} placeholder="Write your inquiry..." />
                  {errors.message ? <p role="alert" className="text-xs text-red-400">{errors.message.message}</p> : null}
                </div>
                <Button type="submit" variant="cinematic">Validate Message Locally (Demo)</Button>
              </form>
            )}
          </HolographicCard>
          </ScrollReveal>
        </div>
      </CinematicSection>
    </PublicShell>
  );
}
