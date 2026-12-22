"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Info, Shield } from "lucide-react";
import { PORTAL_LINKS } from "@/config/navigation";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Never authenticate, never store passwords, never create fake sessions.
    setPassword("");
    setNotice(
      "Authentication backend is not active in this frontend stage. No session was created and no credentials were transmitted or stored."
    );
  };

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Quantum Access · Ant-Man Theme"
        title="Team"
        accentWord="Login"
        subtitle="Quantum Portal UI Preview"
        description="Frontend login interface prepared for future Supabase authentication. Do not enter real passwords during this stage."
        badgeText="Auth Disabled (Demo)"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ScrollReveal variant="slide-left" className="lg:col-span-6">
          <HolographicCard className="h-full border-red-500/30 p-6 sm:p-8">
            <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-blue-500/35 bg-blue-500/10 p-3 text-xs text-blue-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <span>
                Demo interface only. Zero real authentication occurs; entered passwords are cleared immediately and never saved.
              </span>
            </div>

            <form onSubmit={handleDemoSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="login-email" className="text-xs font-medium">
                  Email Address
                </label>
                <Input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="demo@example.edu"
                  autoComplete="off"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="login-password" className="text-xs font-medium">
                    Password (UI Preview Only)
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotOpen(true)}
                    className="cursor-pointer text-xs text-blue-300 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Do not enter real credentials"
                    autoComplete="off"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-platinum-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {notice ? (
                <p role="status" className="rounded-lg border border-fire-orange/40 bg-fire-orange/10 p-3 text-xs text-orange-100">
                  {notice}
                </p>
              ) : null}

              <Button type="submit" variant="cinematic" className="w-full">
                Test Portal Interface (No Auth)
              </Button>
            </form>

            <p className="mt-5 text-center text-xs text-muted-foreground">
              New team?{" "}
              <Link href="/register" className="font-medium text-blue-300 hover:underline">
                Visit Registration
              </Link>
            </p>
          </HolographicCard>
          </ScrollReveal>

          <ScrollReveal variant="slide-right" delay={0.08} className="lg:col-span-6">
          <HolographicCard className="h-full space-y-4 border-blue-500/30 p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-400" aria-hidden="true" />
              <h2 className="font-heading text-lg font-semibold text-platinum-white">
                Role-Based Portal Shell Previews
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Access the five frontend management portals (Participant, Admin, Judge, Organizer, and Volunteer). Mentors and sponsors are managed via public pages and the Admin Portal.
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PORTAL_LINKS.map((portal) => (
                <Button key={portal.href} asChild variant="outline" className="justify-between">
                  <Link href={portal.href}>
                    <span className="truncate">{portal.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </Button>
              ))}
            </div>
          </HolographicCard>
          </ScrollReveal>
        </div>
      </CinematicSection>

      <Modal
        open={forgotOpen}
        onOpenChange={setForgotOpen}
        title="Password Reset Unavailable"
        description="Frontend-only stage notice"
        footer={<Button onClick={() => setForgotOpen(false)}>Close</Button>}
      >
        <p className="text-sm text-muted-foreground">
          Self-service password resets and recovery emails will be enabled once authentication backend integration is approved.
        </p>
      </Modal>
    </PublicShell>
  );
}
