import Link from "next/link";
import { ArrowLeft, CalendarClock, Lock, LogIn, Trophy } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { Container } from "@/components/shared/container";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpiderBackdrop } from "./spider-backdrop";

export function RegistrationClosed() {
  return (
    <section className="relative flex min-h-[82vh] items-center overflow-hidden pt-28 pb-20">
      <SpiderBackdrop />

      <Container className="relative z-10">
        <HolographicCard className="mx-auto max-w-3xl space-y-6 border-red-500/35 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/45 bg-red-500/15 text-red-400">
            <Lock className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <Badge variant="crimson">Portal Closed</Badge>
            <h1 className="font-display text-3xl font-black tracking-tight text-platinum-white sm:text-5xl">
              REGISTRATION <span className="text-red-400">CLOSED</span>
            </h1>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              New team registrations for <strong className="text-platinum-white">{EVENT_CONFIG.name}</strong> ({EVENT_CONFIG.grandFinaleDateLabel}, {EVENT_CONFIG.durationHours} Hours) are no longer accepted. Existing participants can proceed through the links below.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild variant="cinematic" size="lg">
              <Link href="/login">
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Team Login
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/timeline">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                View Timeline
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/shortlisted">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                Shortlisted Teams
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
          </div>
        </HolographicCard>
      </Container>
    </section>
  );
}
